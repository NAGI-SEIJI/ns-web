// Version tags for stylesheets and scripts, so browsers pick up changes
// straight away instead of reusing a cached copy (GitHub Pages lets
// browsers keep files for 10 minutes).
//
// Each file gets a short fingerprint of its contents: base.css?v=3f9a1c0b2e.
// A changed file gets a new fingerprint; unchanged files keep theirs and
// stay cached.
//
// Scripts also load each other (import "./cart.js"), and those addresses
// can't carry a fingerprint directly. An import map in each page's head
// tells the browser which fingerprinted address to use for every script,
// which also keeps shared scripts (language, cart) as one shared copy.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// { "/assets/css/base.css": "3f9a1c0b2e", ... } for every file in srcDir.
export function readAssetVersions(srcDir, siteDir) {
  const versions = {};
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(file);
        continue;
      }
      const sitePath = "/" + path.relative(siteDir, file).split(path.sep).join("/");
      versions[sitePath] = createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 10);
    }
  };
  walk(srcDir);
  return versions;
}

// "/assets/css/base.css" -> "/assets/css/base.css?v=3f9a1c0b2e"
export function versioned(versions, sitePath) {
  const v = versions[sitePath];
  if (!v) throw new Error(`No such asset: ${sitePath}`);
  return `${sitePath}?v=${v}`;
}

// The import map: every script's plain address -> its fingerprinted one.
// Written with the path prefix already applied, because the build's link
// rewriting does not look inside <script> blocks.
export function importMap(versions, pathPrefix) {
  const prefix = `/${pathPrefix.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
  const withPrefix = (sitePath) => prefix + sitePath.slice(1);
  const imports = {};
  for (const sitePath of Object.keys(versions)) {
    if (sitePath.endsWith(".js")) imports[withPrefix(sitePath)] = withPrefix(versioned(versions, sitePath));
  }
  // "</" can't appear inside a <script> block.
  return JSON.stringify({ imports }).replace(/</g, "\\u003c");
}
