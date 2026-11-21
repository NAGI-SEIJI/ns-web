// ---------- Gallery state ----------
const mainImage = document.getElementById("mainImage");
const thumbs = Array.from(document.querySelectorAll(".thumb"));
const thumbsTrack = document.getElementById("thumbsTrack");
const dotsContainer = document.getElementById("dots");
const arrowPrev = document.getElementById("arrowPrev");
const arrowNext = document.getElementById("arrowNext");

const VISIBLE_THUMBS = 5;
const total = thumbs.length;
let current = 0;
let scrollOffset = 0; // index of the first visible thumbnail

// ---------- Dots ----------
const dots = thumbs.map(function (_, i) {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", "Go to image " + (i + 1));
  dot.addEventListener("click", function () {
    setCurrent(i);
  });
  dotsContainer.appendChild(dot);
  return dot;
});

// ---------- Core ----------
function setCurrent(i) {
  current = (i + total) % total;
  mainImage.src = thumbs[current].dataset.src;

  thumbs.forEach(function (t, idx) {
    t.classList.toggle("is-active", idx === current);
  });
  dots.forEach(function (d, idx) {
    d.classList.toggle("is-active", idx === current);
  });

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

  const first = thumbs[0];
  const gap = parseFloat(getComputedStyle(thumbsTrack).gap) || 0;
  const step = first.getBoundingClientRect().width + gap;
  thumbsTrack.style.transform = "translateX(" + -(scrollOffset * step) + "px)";
}

// ---------- Events ----------
arrowPrev.addEventListener("click", function () {
  setCurrent(current - 1);
});

arrowNext.addEventListener("click", function () {
  setCurrent(current + 1);
});

thumbs.forEach(function (thumb, i) {
  thumb.addEventListener("click", function () {
    setCurrent(i);
  });
});

window.addEventListener("resize", applyScroll);

// ---------- Lightbox ----------
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const enlargeBtn = document.getElementById("enlargeBtn");

function openLightbox() {
  lightboxImage.src = mainImage.src;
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

lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
    closeLightbox();
  }
});

// ---------- Init ----------
setCurrent(0);
