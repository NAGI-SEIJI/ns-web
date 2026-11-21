// Product photo frames. See .frame in components.css.

import { IMAGE_BASE } from "./config.js";

const srcset = (image) => image.sizes.map((s) => `${IMAGE_BASE}${s.file} ${s.w}w`).join(", ");
const largest = (image) => IMAGE_BASE + image.sizes.at(-1).file;

// Points an <img> at a photo, choosing the right size for the screen.
export function setImage(img, image, sizes) {
  img.classList.remove("is-loaded");
  img.width = image.width;
  img.height = image.height;
  img.sizes = sizes;
  img.srcset = srcset(image);
  img.src = largest(image);
  if (img.complete) img.classList.add("is-loaded");
}

export function largestUrl(image) {
  return largest(image);
}

// A frame holding one photo. `image` is an entry from the product data,
// or undefined for a product without photos, which gets an outlined box.
// `sizes` tells the browser how wide the frame is drawn, e.g. "33vw".
export function createFrame(image, { sizes, alt = "", eager = false } = {}) {
  const frame = document.createElement("div");
  frame.className = "frame";

  if (!image) {
    // @@PLACEHOLDER@@ product photo not chosen yet (outlined box)
    frame.classList.add("is-placeholder");
    return frame;
  }

  frame.style.setProperty("--frame-color", image.color);
  const img = document.createElement("img");
  img.alt = alt;
  img.decoding = "async";
  img.loading = eager ? "eager" : "lazy";
  img.addEventListener("load", () => img.classList.add("is-loaded"));
  setImage(img, image, sizes);
  frame.append(img);
  return frame;
}
