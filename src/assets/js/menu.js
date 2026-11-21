// Phone menu: the menu button opens the menu as a full-screen list.
// Closes with the X, the Escape key, or by following a link.
// On computers the button is hidden and none of this is used.

const menu = document.getElementById("siteMenu");
const openButton = document.getElementById("menuOpen");
const closeButton = document.getElementById("menuClose");

function setOpen(open) {
  menu.classList.toggle("is-open", open);
  openButton.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
  if (open) menu.querySelector("a")?.focus();
  else openButton.focus();
}

if (menu && openButton && closeButton) {
  openButton.addEventListener("click", () => setOpen(true));
  closeButton.addEventListener("click", () => setOpen(false));
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) setOpen(false);
  });
  // If the window is widened past phone size while open, release the page.
  matchMedia("(min-width: 961px)").addEventListener("change", (e) => {
    if (e.matches && menu.classList.contains("is-open")) setOpen(false);
  });
}
