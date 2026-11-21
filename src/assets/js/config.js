// Site-wide settings for browser code.

// The folder the site is served from: "/" on its own domain, or e.g.
// "/ns-web/" on GitHub Pages before the domain is connected. Worked out
// from this file's own address (<base>/assets/js/config.js), so it never
// needs changing.
export const BASE = new URL("../../", import.meta.url).pathname;

// Where processed photos are served from. To move photos to a CDN,
// upload the contents of the built img/ folder there and change this
// to the CDN address, e.g. "https://cdn.example.com/img/".
export const IMAGE_BASE = `${BASE}img/`;

// The photo list written by the image pipeline.
export const IMAGE_MANIFEST = `${BASE}data/images.json`;
