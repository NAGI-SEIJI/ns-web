// Product sheet.
//
// Reads content/products.csv (one row per product) and content/settings.csv
// (shop-wide defaults), links each product to its photos, and writes
// .cache/data/products.json for the site.
//
// Photos: every product has a folder under content/images/ named after its
// product code. All photos in that folder belong to it, in filename order;
// the first one is the main photo.
//
// The sheets are meant to be edited in Excel, so this accepts both
// "CSV UTF-8" and Excel's default Japanese CSV encoding (Shift-JIS), and
// forgives full-width digits and prices written like "¥12,000" or "12000円".
// Lines starting with # are ignored.

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { parse } from "csv-parse/sync";

// Sheet header -> field name. Order here is the order in the sheet.
const COLUMNS = {
  "商品名": "name",
  "価格": "price",
  "商品コード": "code",
  "コレクション名": "collection",
  "区分": "type",
  "作家・制作者": "maker",
  "サイズ": "size",
  "素材": "material",
  "落款": "seal",
  "箱": "box",
  "説明": "description",
  "納期": "leadTime",
  "お手入れ": "care",
  "公開": "visible",
  "商品名（英語）": "nameEn",
  "説明（英語）": "descriptionEn",
};
const REQUIRED = ["name", "price", "code"];

// Settings sheet: 項目 -> field name.
// The first two are product defaults; then the shop's contact details,
// shown on the contact page (blank ones are left out); then the photo at
// the top of the home page (a photo's file name, e.g. K-18-4).
const SETTINGS = {
  "納期（既定）": "leadTime",
  "お手入れ（既定）": "care",
  "メールアドレス": "email",
  "電話番号": "phone",
  "受付時間": "hours",
  "所在地": "address",
  "Instagram": "instagram",
  "YouTube": "youtube",
  "トップ画像": "heroImage",
};

// Values in the 公開 column that hide a product.
const HIDDEN = new Set(["no", "false", "0", "x", "×", "いいえ", "非公開", "非表示"]);

// The 区分 value that marks the row selling a whole collection as one item.
// Any other value is kept as a plain label.
export const TYPE_SET = "セット";

// Display text (names, descriptions...) is only trimmed, so it shows exactly
// as typed. Codes, prices and control values are also NFKC-normalised, so
// full-width input like "Ｋ－０１" or "１２，０００" still works.
const trim = (value) => (value ?? "").trim();
const clean = (value) => trim(value).normalize("NFKC");

// Header names are compared after the same normalisation as the sheet,
// so full-width brackets and the like still match.
const normalizeKeys = (map) => Object.fromEntries(Object.entries(map).map(([k, v]) => [clean(k), v]));
const COLUMN_KEYS = normalizeKeys(COLUMNS);
const SETTING_KEYS = normalizeKeys(SETTINGS);

// Returns { headers, rows }.
async function readSheet(file) {
  const bytes = await readFile(file);
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    text = new TextDecoder("shift_jis").decode(bytes);
  }
  text = text.replace(/\r\n?/g, "\n");
  let headers = [];
  const rows = parse(text, {
    bom: true,
    columns: (row) => (headers = row.map(clean)),
    comment: "#",
    comment_no_infix: true,
    skip_empty_lines: true,
    relax_column_count: true,
    info: true,
    raw: true,
  });
  return { headers, rows };
}

function parsePrice(raw) {
  // Excel's Japanese encoding stores ¥ as the backslash byte.
  const digits = clean(raw).replace(/[¥￥\\円,\s]/g, "");
  return /^\d+$/.test(digits) ? Number(digits) : null;
}

// Every setting from the settings sheet, by field name.
export async function readSettings(file, warnings = []) {
  const defaults = {};
  for (const { record } of (await readSheet(file)).rows) {
    const key = SETTING_KEYS[clean(record["項目"])];
    if (key) defaults[key] = trim(record["内容"]);
    else if (clean(record["項目"])) warnings.push(`settings.csv: unknown item "${record["項目"]}" ignored`);
  }
  return defaults;
}

export async function buildProducts({ productsFile, settingsFile, images, outFile }) {
  const errors = [];
  const warnings = [];
  const defaults = await readSettings(settingsFile, warnings);
  const { headers, rows } = await readSheet(productsFile);
  const sheet = path.basename(productsFile);

  for (const h of headers) {
    if (h && !(h in COLUMN_KEYS)) warnings.push(`${sheet}: unknown column "${h}" ignored`);
  }
  for (const [h, key] of Object.entries(COLUMN_KEYS)) {
    if (REQUIRED.includes(key) && !headers.includes(h)) errors.push(`${sheet}: required column "${h}" is missing`);
  }

  // Photos grouped by folder (= product code), in natural filename order.
  const photos = {};
  for (const key of Object.keys(images).sort((a, b) => a.localeCompare(b, "ja", { numeric: true }))) {
    const [folder, ...rest] = key.split("/");
    if (rest.length !== 1) {
      warnings.push(`images/${key}: photos must sit directly inside a product folder; ignored`);
      continue;
    }
    (photos[folder] ??= []).push(images[key]);
  }

  const products = [];
  const seen = new Map();

  for (const { record, info, raw } of rows) {
    const row = {};
    for (const [h, key] of Object.entries(COLUMN_KEYS)) row[key] = trim(record[h]);
    for (const key of ["code", "type", "visible"]) row[key] = clean(row[key]);
    // The parser reports the line a row ends on; a cell with line breaks
    // makes that later than where the row starts.
    const line = info.lines - (raw.replace(/\n$/, "").match(/\n/g)?.length ?? 0);
    const at = `${sheet} line ${line} (${row.code || row.name || "no code"})`;

    if (!row.name) errors.push(`${at}: 商品名 is empty`);
    const price = parsePrice(row.price);
    if (price === null) errors.push(`${at}: 価格 "${row.price}" is not a number`);
    if (!/^[A-Za-z0-9_-]+$/.test(row.code)) {
      errors.push(`${at}: 商品コード "${row.code}" must use only letters, digits, - and _`);
    } else if (seen.has(row.code)) {
      errors.push(`${at}: 商品コード "${row.code}" is already used on line ${seen.get(row.code)}`);
    } else {
      seen.set(row.code, line);
    }

    if (HIDDEN.has(row.visible.toLowerCase())) continue;

    if (row.type === TYPE_SET && !row.collection) {
      warnings.push(`${at}: a ${TYPE_SET} row needs a コレクション名 to know which pieces it sells`);
    }
    if (!photos[row.code]) warnings.push(`${at}: no photo folder images/${row.code}/; shown with a placeholder`);

    const { visible, ...fields } = row;
    products.push({
      ...fields,
      price,
      // Missing English falls back to the Japanese text.
      nameEn: row.nameEn || row.name,
      descriptionEn: row.descriptionEn || row.description,
      leadTime: row.leadTime || defaults.leadTime || "",
      care: row.care || defaults.care || "",
      images: photos[row.code] ?? [],
    });
  }

  for (const folder of Object.keys(photos)) {
    if (!seen.has(folder)) warnings.push(`images/${folder}/: no product with this code; photos unused`);
  }

  for (const w of warnings) console.warn(`[products] ${w}`);
  if (errors.length) throw new Error(`Product sheet has errors:\n  ${errors.join("\n  ")}`);

  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, JSON.stringify(products));
  return products;
}
