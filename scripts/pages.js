// Text pages (About, and later the shipping / legal / privacy pages),
// one Markdown file each in content/pages/:
//
//   content/pages/about.md      Japanese (required), with a header:
//                                 ---
//                                 title: 凪青磁について
//                                 titleEn: About Nagi Seiji   (optional)
//                                 ---
//   content/pages/about.en.md   English body (optional)
//
// About uses the text before the first "## heading" as its lead and each
// "## heading" as a section with a photo. The other pages show the text as
// written. Missing English falls back to the Japanese.

import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import MarkdownIt from "markdown-it";

const md = new MarkdownIt({ html: true });

// Splits rendered HTML into the lead and one chunk per <h2> section.
function split(html) {
  const [lead, ...sections] = html.split(/(?=<h2[\s>])/);
  return { lead: lead.trim(), sections: sections.map((s) => s.trim()) };
}

export async function readPage(dir, name) {
  const file = path.join(dir, `${name}.md`);
  const { data, content } = matter(await readFile(file, "utf8"));
  if (!data.title) throw new Error(`pages/${name}.md: missing title`);

  let contentEn = null;
  try {
    contentEn = matter(await readFile(path.join(dir, `${name}.en.md`), "utf8")).content;
  } catch {}

  const html = md.render(content);
  const htmlEn = contentEn ? md.render(contentEn) : html;
  return {
    slug: name,
    title: String(data.title),
    titleEn: String(data.titleEn || data.title),
    html,
    htmlEn,
    ja: split(html),
    en: split(htmlEn),
  };
}
