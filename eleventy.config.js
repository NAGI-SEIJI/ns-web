import { HtmlBasePlugin } from "@11ty/eleventy";
import { processImages } from "./scripts/images.js";
import { buildProducts, readSettings } from "./scripts/products.js";
import { lookup } from "./src/assets/js/i18n.js";
import { readJournal, journalCategories } from "./scripts/journal.js";
import { readPage } from "./scripts/pages.js";
import { IMAGE_HOST } from "./src/assets/js/image-host.js";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { readAssetVersions, versioned, importMap } from "./scripts/asset-versions.js";

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The folder the site is served from (see pathPrefix at the bottom).
const PATH_PREFIX = process.env.PATH_PREFIX || "/";

export default function (eleventyConfig) {
  // Adds the path prefix (see pathPrefix below) to every link in the HTML.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Version tags for stylesheets and scripts (see scripts/asset-versions.js),
  // worked out afresh on every build.
  let assetVersions = {};
  eleventyConfig.on("eleventy.before", () => {
    assetVersions = readAssetVersions("src/assets", "src");
  });
  // {{ "/assets/css/base.css" | asset }} -> "/assets/css/base.css?v=..."
  eleventyConfig.addFilter("asset", (sitePath) => versioned(assetVersions, sitePath));
  // {% importMap %}: the JSON for <script type="importmap"> in the page head.
  eleventyConfig.addShortcode("importMap", () => importMap(assetVersions, PATH_PREFIX));

  // Process photos and the product sheet before every build.
  // Already-processed photos are skipped, so this is quick after the first run.
  eleventyConfig.on("eleventy.before", async () => {
    const images = await processImages({
      srcDir: "content/images",
      outDir: ".cache/img",
      metaDir: ".cache/meta",
      manifestFile: ".cache/data/images.json",
    });
    await buildProducts({
      productsFile: "content/products.csv",
      settingsFile: "content/settings.csv",
      images,
      outFile: ".cache/data/products.json",
    });
  });
  eleventyConfig.addWatchTarget("content/");

  // The settings sheet, for pages built from it (e.g. contact details).
  eleventyConfig.addGlobalData("settings", () => readSettings("content/settings.csv"));

  // Journal entries (articles and news) from content/journal/, newest first.
  eleventyConfig.addGlobalData("journal", () => readJournal("content/journal"));
  eleventyConfig.addFilter("journalCategories", journalCategories);
  eleventyConfig.addFilter("head", (list, n) => list.slice(0, n));

  // Photos for frames built into pages (see partials/frame.njk). The image
  // list is written by the image step above, which runs before this data.
  eleventyConfig.addGlobalData("imageBase", IMAGE_HOST || "/img/");
  eleventyConfig.addGlobalData("images", async () => JSON.parse(await readFile(".cache/data/images.json", "utf8")));
  // Finds a photo by its file name, with or without folder and extension
  // ("K-18-4", "K-18-4.jpg" or "K-18/K-18-4.jpg"). Empty if not found.
  eleventyConfig.addFilter("findImage", (images, name) => {
    const want = path.parse(String(name || "").trim()).name.toLowerCase();
    if (!want) return null;
    const key = Object.keys(images).find((k) => path.parse(k).name.toLowerCase() === want);
    if (!key) console.warn(`[images] photo "${name}" not found in content/images/`);
    return key ? images[key] : null;
  });

  // Text pages from content/pages/.
  eleventyConfig.addGlobalData("pages", async () => ({
    about: await readPage("content/pages", "about"),
  }));
  // Plain text pages, one page each (see src/text-page.njk).
  eleventyConfig.addGlobalData("textPages", () =>
    Promise.all(["shipping", "legal", "privacy", "terms"].map((name) => readPage("content/pages", name))),
  );

  // {% t "key" %}: the text in both languages; CSS shows the selected one.
  eleventyConfig.addShortcode("t", (key) => {
    const { ja, en } = lookup(key);
    return `<span class="i18n" lang="ja">${escapeHtml(ja)}</span><span class="i18n" lang="en">${escapeHtml(en)}</span>`;
  });
  // {{ "key" | t("en") }}: the text in one language, for attributes and <title>.
  eleventyConfig.addFilter("t", (key, lang) => escapeHtml(lookup(key)[lang]));

  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy({ ".cache/img": "img", ".cache/data": "data" });

  return {
    // The folder the site is served from. "/" normally; on GitHub Pages
    // before the domain is connected, the deploy sets PATH_PREFIX to the
    // repo folder (e.g. "/ns-web/") and Eleventy adds it to every link.
    pathPrefix: PATH_PREFIX,
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
  };
}
