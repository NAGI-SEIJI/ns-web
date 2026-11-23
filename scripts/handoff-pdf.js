// Prints HANDOFF.md to HANDOFF.pdf, styled like the site.
//
//   npm run handoff:pdf
//
// The Markdown file stays the source; this only produces the PDF. Each
// language part is marked with its language (ja, zh-CN, en) so each gets its
// own glyphs: without it, kanji can fall back to a Chinese font, and Chinese
// to a Japanese one. Uses the site's
// fonts (Google Fonts and Fontsource), so it needs an internet connection, and
// Microsoft Edge (or Chrome) to print.

import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import MarkdownIt from "markdown-it";

const SOURCE = "HANDOFF.md";
const OUTPUT = "HANDOFF.pdf";
const WORK_DIR = ".cache/handoff";
const PAGE_BREAK = '<div style="page-break-after: always;"></div>';

const BROWSERS = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];

// Heading text -> an id for links. Keeps Japanese characters.
const idFor = (text) =>
  "h-" + text.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");

const md = new MarkdownIt({ html: true, linkify: true });

// Headings get ids, so contents links can point at them.
md.renderer.rules.heading_open = (tokens, i, options, env, self) => {
  tokens[i].attrSet("id", idFor(tokens[i + 1].content));
  return self.renderToken(tokens, i, options);
};

// Obsidian heading links [[#Heading|label]] -> ordinary links to the ids.
const convertLinks = (text) =>
  text.replace(/\[\[#([^|\]]+)\|([^\]]+)\]\]/g, (_, heading, label) => `[${label}](#${idFor(heading)})`);

function cover(date) {
  return `
<section class="cover">
  <div class="cover-logo">
    <span class="cover-logo-ja">凪青磁</span>
    <span class="cover-logo-en">NAGI SEIJI</span>
  </div>
  <div class="cover-title">
    <p lang="ja">ウェブサイト 引き継ぎ資料</p>
    <p lang="zh-CN">网站交接资料</p>
    <p lang="en">Website Handover</p>
  </div>
  <p class="cover-date">${date}</p>
</section>`;
}

const CSS = `
@page {
  size: A4;
  margin: 20mm 18mm 22mm;
  @bottom-center {
    content: counter(page);
    font-family: "Jost", sans-serif;
    font-size: 8.5pt;
    color: #86987f;
  }
}
@page :first {
  @bottom-center { content: none; }
}

:root {
  --ink: #333831;
  --soft: #4a4f47;
  --muted: #86987f;
  --line: #e0ddcf;
  --paper-tint: #f2f0e7;
  --sans: "Jost", "Zen Kaku Gothic New", sans-serif;
  --serif: "Cormorant Garamond", "Shippori Mincho", serif;
  --mono: "JetBrains Mono", "BIZ UDGothic", Consolas, monospace;
}
:lang(ja) {
  --sans: "Zen Kaku Gothic New", "Jost", sans-serif;
  --serif: "Shippori Mincho", "Cormorant Garamond", serif;
}
/* Chinese: Noto Sans / Serif SC, the closest matches to the Japanese pair. */
:lang(zh) {
  --sans: "Jost", "Noto Sans SC", sans-serif;
  --serif: "Cormorant Garamond", "Noto Serif SC", serif;
  --mono: "JetBrains Mono", "Noto Sans SC", Consolas, monospace;
}
/* The English half sets its own fonts, rather than inheriting the
   Japanese order from the page. */
:lang(en) {
  --sans: "Jost", "Zen Kaku Gothic New", sans-serif;
  --serif: "Cormorant Garamond", "Shippori Mincho", serif;
}

* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  margin: 0;
  font-family: var(--sans);
  font-size: 9.6pt;
  line-height: 1.75;
  color: var(--ink);
  font-variant-numeric: lining-nums;
}
/* Japanese: standard line breaking, justified, as in printed documents.
   (Selectors like p:lang(ja) match the text's own language; ":lang(ja) p"
   would also match English inside the Japanese-marked page.) */
p:lang(ja), li:lang(ja), p:lang(zh), li:lang(zh) { line-break: strict; text-align: justify; }

/* ---------- Cover ---------- */
.cover {
  height: 250mm;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  break-after: page;
}
.cover-logo { display: flex; flex-direction: column; align-items: center; }
.cover-logo-ja {
  font-family: "Shippori Mincho", serif;
  font-weight: 600;
  font-size: 40pt;
  letter-spacing: 0.3em;
  padding-left: 0.3em;
}
.cover-logo-en {
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
  font-size: 11pt;
  letter-spacing: 0.42em;
  padding-left: 0.42em;
  margin-top: 6pt;
}
.cover-title {
  margin-top: 42mm;
  padding-top: 10mm;
  border-top: 1px solid var(--line);
  width: 90mm;
}
.cover-title p { margin: 0; }
.cover-title p:lang(ja) { font-family: "Shippori Mincho", serif; font-size: 16pt; letter-spacing: 0.12em; }
.cover-title p:lang(zh) { font-family: "Noto Serif SC", serif; font-weight: 500; font-size: 14pt; letter-spacing: 0.12em; margin-top: 4pt; }
.cover-title p:lang(en) { font-family: "Cormorant Garamond", serif; font-size: 14pt; letter-spacing: 0.08em; margin-top: 4pt; }
.cover-date { margin-top: 8mm; font-family: "Jost", sans-serif; font-size: 9pt; letter-spacing: 0.14em; color: var(--muted); }

/* ---------- Language halves ---------- */
.half + .half { break-before: page; }
/* Each part resolves the font variables for its own language; otherwise it
   would inherit the body's font, resolved for the page's Japanese. */
.half { font-family: var(--sans); }

/* ---------- Headings ---------- */
h1, h2, h3, h4 {
  font-family: var(--serif);
  font-weight: 500;
  line-height: 1.35;
  break-after: avoid;
  break-inside: avoid;
}
h1 { font-size: 21pt; margin: 0 0 10pt; }
h2 {
  font-size: 15pt;
  margin: 0 0 12pt;
  padding-bottom: 5pt;
  border-bottom: 1px solid var(--line);
}
h3 { font-size: 12pt; margin: 18pt 0 6pt; }
h2 { margin-top: 26pt; }
h1 + p { margin-top: 4pt; }

p { margin: 0 0 7pt; orphans: 3; widows: 3; }
strong { font-weight: 500; color: #1f231e; }
strong:lang(ja), strong:lang(zh) { font-weight: 700; }
em { font-style: normal; color: var(--soft); }

a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: #b9c2b4;
  text-decoration-thickness: 0.6pt;
  text-underline-offset: 2pt;
  overflow-wrap: anywhere;
}
#h-目次 + ol a, #h-目录 + ol a, #h-contents + ol a { text-decoration: none; }

hr { display: none; }

/* ---------- Lists ---------- */
ul, ol { margin: 0 0 8pt; padding-left: 15pt; }
li { margin: 1.5pt 0; break-inside: avoid; }
ol > li::marker { color: var(--muted); font-family: "Jost", sans-serif; }
li > ul, li > ol { margin: 2pt 0 2pt; }
/* Bullets drawn with CSS: fonts draw the bullet character inconsistently. */
ul { list-style: none; }
ul > li { position: relative; }
ul > li::before {
  content: "";
  position: absolute;
  left: -10pt;
  top: 0.78em;
  width: 3.4pt;
  height: 3.4pt;
  border-radius: 50%;
  background: var(--muted);
}
li ul > li::before { background: none; border: 0.8pt solid var(--muted); width: 3pt; height: 3pt; }

/* Bold lines that introduce a list ("Header", "Pages"...) */
p > strong:only-child { display: inline-block; margin-top: 6pt; font-family: var(--serif); font-weight: 600; font-size: 10.5pt; }

/* ---------- Code ---------- */
/* Inline code: a light pill with a hairline border and warm ink. */
code {
  font-family: var(--mono);
  font-size: 0.82em;
  color: #a8452f;
  background: #f6f4ee;
  border: 0.5pt solid #e2ded2;
  padding: 0.3pt 3.2pt;
  border-radius: 3pt;
  /* Move to the next line whole; break inside only if it can't fit a line. */
  word-break: normal;
  overflow-wrap: anywhere;
}
pre {
  background: var(--paper-tint);
  border: 1px solid var(--line);
  border-radius: 3pt;
  padding: 8pt 10pt;
  margin: 0 0 10pt;
  break-inside: avoid;
  white-space: pre-wrap;
}
pre code { background: none; border: 0; padding: 0; color: var(--ink); font-size: 8pt; line-height: 1.6; word-break: normal; }

/* ---------- Tables ---------- */
table { width: 100%; border-collapse: collapse; margin: 4pt 0 10pt; font-size: 8.8pt; line-height: 1.5; }
thead { display: table-header-group; }
tr { break-inside: avoid; }
th, td { border: 1px solid var(--line); padding: 3.5pt 6pt; vertical-align: top; text-align: left; }
th { white-space: nowrap; }
/* First-column names (column names, settings, measures) stay whole. */
td:first-child:lang(ja), td:first-child:lang(zh) { word-break: keep-all; }
th { background: var(--paper-tint); font-weight: 500; }
th:lang(ja), th:lang(zh) { font-weight: 700; }

/* ---------- Contents ---------- */
#${idFor("目次")}, #${idFor("目录")}, #${idFor("Contents")} { break-before: avoid; margin-top: 22pt; }
#${idFor("目次")} + ol, #${idFor("目录")} + ol, #${idFor("Contents")} + ol { font-size: 10pt; }
`;

async function main() {
  const source = await readFile(SOURCE, "utf8");
  const parts = source.split(PAGE_BREAK);
  if (parts.length !== 3) {
    throw new Error(`Expected Japanese, Chinese and English parts separated by two page breaks in ${SOURCE}; found ${parts.length} part(s)`);
  }
  const [ja, zh, en] = parts;

  const now = new Date();
  const date = `${now.getFullYear()}年${now.getMonth() + 1}月 · ${now.toLocaleString("en-GB", { month: "long" })} ${now.getFullYear()}`;

  const html = `<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>凪青磁 ウェブサイト 引き継ぎ資料 / 网站交接资料 / Nagi Seiji Website Handover</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=BIZ+UDGothic&family=Shippori+Mincho:wght@500;600&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=block" rel="stylesheet">
<!-- Cormorant Garamond, Jost and Noto SC as fixed-weight fonts: Google Fonts
     serves them as variable fonts, whose overlapping outlines some PDF viewers
     draw with gaps. -->
<link href="https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-sc@5.2.8/400.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-sc@5.2.8/500.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-sc@5.2.8/700.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/noto-serif-sc@5.2.8/500.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/noto-serif-sc@5.2.8/600.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5.3.0/500.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/cormorant-garamond@5.3.0/600.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/jost@5.3.0/400.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/jost@5.3.0/500.css" rel="stylesheet">
<link href="https://cdn.jsdelivr.net/npm/@fontsource/jetbrains-mono@5.3.0/400.css" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
${cover(date)}
<section class="half" lang="ja">${md.render(convertLinks(ja))}</section>
<section class="half" lang="zh-CN">${md.render(convertLinks(zh))}</section>
<section class="half" lang="en">${md.render(convertLinks(en))}</section>
</body>
</html>`;

  await mkdir(WORK_DIR, { recursive: true });
  const htmlFile = path.resolve(WORK_DIR, "handoff.html");
  await writeFile(htmlFile, html);

  const browser = BROWSERS.find((p) => existsSync(p));
  if (!browser) throw new Error("No Edge or Chrome found to print the PDF");

  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    // Time for the fonts to download before printing.
    "--virtual-time-budget=20000",
    `--print-to-pdf=${path.resolve(OUTPUT)}`,
    pathToFileURL(htmlFile).href,
  ], { stdio: "ignore" });

  console.log(`Wrote ${OUTPUT}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
