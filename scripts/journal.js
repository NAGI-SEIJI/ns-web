// Journal: articles and news, one Markdown file per entry in content/journal/.
//
//   content/journal/2026-11-12-gyokko-shunpei.md      Japanese (required)
//   content/journal/2026-11-12-gyokko-shunpei.en.md   English body (optional)
//
// Each Japanese file starts with a header:
//   ---
//   title: 記事のタイトル
//   titleEn: English title          (optional)
//   date: 2026-11-12
//   category: 器のかたち             (news uses お知らせ)
//   excerpt: 一覧に出る短い紹介文
//   excerptEn: Short English intro  (optional)
//   ---
// The file name (without .md) becomes the page address:
//   /journal/2026-11-12-gyokko-shunpei.html
// Missing English falls back to the Japanese.

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import MarkdownIt from "markdown-it";

const md = new MarkdownIt({ html: true, typographer: false });
const REQUIRED = ["title", "date", "category"];

function isoDate(value) {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  const s = String(value ?? "").trim().replace(/[./]/g, "-");
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
}

export async function readJournal(dir) {
  const files = (await readdir(dir)).filter((f) => f.endsWith(".md") && !f.endsWith(".en.md"));
  const errors = [];
  const entries = [];

  for (const file of files) {
    const slug = file.slice(0, -3);
    const { data, content } = matter(await readFile(path.join(dir, file), "utf8"));

    const missing = REQUIRED.filter((key) => !data[key]);
    if (missing.length) errors.push(`journal/${file}: missing ${missing.join(", ")}`);
    if (!/^[A-Za-z0-9_-]+$/.test(slug)) errors.push(`journal/${file}: file name must use only letters, digits, - and _`);
    const date = isoDate(data.date);
    if (data.date && !date) errors.push(`journal/${file}: date "${data.date}" should look like 2026-11-12`);
    if (missing.length || !date) continue;

    let contentEn = null;
    try {
      contentEn = matter(await readFile(path.join(dir, `${slug}.en.md`), "utf8")).content;
    } catch {}

    const html = md.render(content);
    entries.push({
      slug,
      url: `/journal/${slug}.html`,
      date,
      dateLabel: date.replace(/-/g, "."),
      category: String(data.category),
      title: String(data.title),
      titleEn: String(data.titleEn || data.title),
      excerpt: String(data.excerpt || ""),
      excerptEn: String(data.excerptEn || data.excerpt || ""),
      html,
      htmlEn: contentEn ? md.render(contentEn) : html,
    });
  }

  if (errors.length) throw new Error(`Journal has errors:\n  ${errors.join("\n  ")}`);

  // Newest first.
  return entries.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

// Categories in order of their newest entry.
export function journalCategories(entries) {
  return [...new Set(entries.map((e) => e.category))];
}
