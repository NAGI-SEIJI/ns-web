// Announcement bar: the close button hides it for the rest of the visit.
const KEY = "announcement-dismissed";
const button = document.getElementById("announcementClose");

if (button) {
  button.addEventListener("click", () => {
    document.documentElement.classList.add(KEY);
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
  });
}
