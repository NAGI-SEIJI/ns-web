// Site-wide settings for browser code.

import { IMAGE_HOST } from "./image-host.js";

// The folder the site is served from: "/" on its own domain, or e.g.
// "/ns-web/" on GitHub Pages before the domain is connected. Worked out
// from this file's own address (<base>/assets/js/config.js), so it never
// needs changing.
export const BASE = new URL("../../", import.meta.url).pathname;

// Where processed photos are served from: the site's own img/ folder,
// unless a CDN address is set in image-host.js.
export const IMAGE_BASE = IMAGE_HOST || `${BASE}img/`;

// The photo list written by the image pipeline.
export const IMAGE_MANIFEST = `${BASE}data/images.json`;
