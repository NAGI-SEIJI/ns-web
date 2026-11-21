// Image pipeline.
//
// Reads every photo under content/images/, whatever its size, shape or
// orientation, and writes web-ready copies to .cache/img/ plus a manifest
// (.cache/data/images.json) that the site reads. Per-photo results are
// cached in .cache/meta/. For each photo it:
//   - fixes rotation from the photo's own orientation data
//   - strips all metadata (phone photos can carry GPS location)
//   - makes WebP copies at several widths (never upscaled)
//   - records the real width and height
//   - samples the colour around the edges, used to fill the frame around it
//
// Output files are named by a hash of the source file's contents, so a
// photo is only processed once, and renaming a source file costs nothing.
// The manifest is keyed by the source path, e.g. "W1/W1-01-2.jpg".

import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 960, 1600, 2400];
const QUALITY = 80;
const IGNORED = new Set(["thumbs.db", "desktop.ini"]);
const SUPPORTED = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]);

// Bump this whenever the processing settings above change, so every
// photo is reprocessed instead of reusing old cached copies.
const VERSION = 1;

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((e) => e.isFile() && !e.name.startsWith(".") && !IGNORED.has(e.name.toLowerCase()))
    .map((e) => path.join(e.parentPath ?? e.path, e.name));
}

// Median colour of the outermost ring of pixels: robust against the
// object itself touching the edge in a few places.
async function edgeColor(image) {
  const size = 24;
  const { data } = await image
    .clone()
    .resize(size, size, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const channels = [[], [], []];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (x > 0 && y > 0 && x < size - 1 && y < size - 1) continue;
      const i = (y * size + x) * 3;
      for (let c = 0; c < 3; c++) channels[c].push(data[i + c]);
    }
  }

  const median = (values) => values.sort((a, b) => a - b)[values.length >> 1];
  return "#" + channels.map((v) => median(v).toString(16).padStart(2, "0")).join("");
}

async function processOne(file, outDir, metaDir) {
  const source = await readFile(file);
  const hash = createHash("sha256").update(source).update(`v${VERSION}`).digest("hex").slice(0, 16);
  const metaFile = path.join(metaDir, `${hash}.json`);

  if (existsSync(metaFile)) {
    return JSON.parse(await readFile(metaFile, "utf8"));
  }

  // rotate() with no argument applies the photo's orientation data.
  const image = sharp(source).rotate();
  const info = await sharp(source).metadata();
  // Orientations 5-8 mean the photo is stored sideways.
  const sideways = (info.orientation ?? 1) >= 5;
  const width = sideways ? info.height : info.width;
  const height = sideways ? info.width : info.height;

  const targets = WIDTHS.filter((w) => w < width);
  targets.push(Math.min(width, WIDTHS.at(-1)));

  const sizes = [];
  for (const w of [...new Set(targets)]) {
    const name = `${hash}-${w}.webp`;
    await image.clone().resize({ width: w }).webp({ quality: QUALITY }).toFile(path.join(outDir, name));
    sizes.push({ w, file: name });
  }

  const largest = sizes.at(-1).w;
  const meta = {
    width: largest,
    height: Math.round((height * largest) / width),
    color: await edgeColor(image),
    sizes,
  };

  await writeFile(metaFile, JSON.stringify(meta));
  return meta;
}

export async function processImages({ srcDir, outDir, metaDir, manifestFile }) {
  await mkdir(outDir, { recursive: true });
  await mkdir(metaDir, { recursive: true });

  const files = (await listFiles(srcDir)).sort();
  const manifest = {};
  const errors = [];

  for (const file of files) {
    const key = path.relative(srcDir, file).split(path.sep).join("/");
    const ext = path.extname(file).toLowerCase();

    if (!SUPPORTED.has(ext)) {
      errors.push(`${key}: unsupported file type "${ext}" (use JPG, PNG or WebP)`);
      continue;
    }

    try {
      manifest[key] = await processOne(file, outDir, metaDir);
    } catch (err) {
      errors.push(`${key}: could not be read as an image (${err.message})`);
    }
  }

  if (errors.length) {
    throw new Error(`Image pipeline failed:\n  ${errors.join("\n  ")}`);
  }

  await mkdir(path.dirname(manifestFile), { recursive: true });
  await writeFile(manifestFile, JSON.stringify(manifest));
  return manifest;
}
