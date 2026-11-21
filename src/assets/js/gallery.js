// Product gallery: main photo with arrows, dots, a scrolling strip of
// thumbnails (5 visible) and a full-screen view. Ported from the previous
// demo's script.js; works with any number of photos, including none.

import { createFrame, setImage, largestUrl } from "./image.js";

const VISIBLE_THUMBS = 5;
const MAIN_SIZES = "(max-width: 960px) 100vw, 58vw";
const THUMB_SIZES = "(max-width: 960px) 20vw, 12vw";

export function initGallery(images, alt) {
  const mainImage = document.getElementById("mainImage");
  const thumbsTrack = document.getElementById("thumbsTrack");
  const thumbsViewport = thumbsTrack.parentElement;
  const dotsContainer = document.getElementById("dots");
  const arrowPrev = document.getElementById("arrowPrev");
  const arrowNext = document.getElementById("arrowNext");
  const enlargeBtn = document.getElementById("enlargeBtn");

  const mainFrame = createFrame(images[0], { sizes: MAIN_SIZES, alt, eager: true });
  mainImage.prepend(mainFrame);

  // No photos: just the outlined placeholder. One photo: no navigation.
  if (images.length === 0) {
    [arrowPrev, arrowNext, enlargeBtn, dotsContainer, thumbsViewport].forEach((el) => (el.hidden = true));
    return;
  }
  if (images.length === 1) {
    [arrowPrev, arrowNext, dotsContainer, thumbsViewport].forEach((el) => (el.hidden = true));
  }

  const mainImg = mainFrame.querySelector("img");
  const total = images.length;
  let current = 0;
  let scrollOffset = 0; // index of the first visible thumbnail

  // ---------- Thumbnails and dots ----------
  const thumbs = images.map((image, i) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "thumb";
    thumb.setAttribute("aria-label", `Show image ${i + 1}`);
    thumb.append(createFrame(image, { sizes: THUMB_SIZES }));
    thumb.addEventListener("click", () => setCurrent(i));
    return thumb;
  });
  thumbsTrack.replaceChildren(...thumbs);

  const dots = images.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `Go to image ${i + 1}`);
    dot.addEventListener("click", () => setCurrent(i));
    return dot;
  });
  dotsContainer.replaceChildren(...dots);

  // ---------- Core ----------
  function setCurrent(i) {
    current = (i + total) % total;
    mainFrame.style.setProperty("--frame-color", images[current].color);
    setImage(mainImg, images[current], MAIN_SIZES);

    thumbs.forEach((t, idx) => t.classList.toggle("is-active", idx === current));
    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === current));

    // Keep the active thumbnail within the visible window
    if (current < scrollOffset) {
      scrollOffset = current;
    } else if (current > scrollOffset + VISIBLE_THUMBS - 1) {
      scrollOffset = current - (VISIBLE_THUMBS - 1);
    }
    applyScroll();
  }

  function applyScroll() {
    const maxOffset = Math.max(0, total - VISIBLE_THUMBS);
    scrollOffset = Math.min(Math.max(scrollOffset, 0), maxOffset);
    const gap = parseFloat(getComputedStyle(thumbsTrack).gap) || 0;
    const step = thumbs[0].getBoundingClientRect().width + gap;
    thumbsTrack.style.transform = `translateX(${-(scrollOffset * step)}px)`;
  }

  arrowPrev.addEventListener("click", () => setCurrent(current - 1));
  arrowNext.addEventListener("click", () => setCurrent(current + 1));
  window.addEventListener("resize", applyScroll);

  // ---------- Lightbox ----------
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");
  lightboxImage.alt = alt;

  function openLightbox() {
    lightboxImage.src = largestUrl(images[current]);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  enlargeBtn.addEventListener("click", openLightbox);
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
  });

  setCurrent(0);
}
