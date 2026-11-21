// Language switch (JA / EN). Japanese by default; the choice is remembered.
//
// The <html> element carries the current language: lang="ja" or lang="en",
// plus the class "lang-en" that CSS uses to show the English text.
// A small script in the page head applies a saved choice before the page
// draws, so there is no flash of the other language.

const KEY = "lang";
const root = document.documentElement;

export function currentLang() {
  return root.classList.contains("lang-en") ? "en" : "ja";
}

function applyTitle() {
  const title = root.dataset[currentLang() === "en" ? "titleEn" : "titleJa"];
  if (title) document.title = title;
}

// Page title in both languages; missing English falls back to Japanese.
export function setTitle(ja, en) {
  root.dataset.titleJa = ja;
  root.dataset.titleEn = en || ja;
  applyTitle();
}

function updateToggle() {
  document.querySelectorAll("[data-set-lang]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === currentLang()));
  });
}

export function setLang(lang) {
  root.classList.toggle("lang-en", lang === "en");
  root.lang = lang;
  try { localStorage.setItem(KEY, lang); } catch (e) {}
  applyTitle();
  updateToggle();
}

document.querySelectorAll("[data-set-lang]").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.setLang));
});
applyTitle();
updateToggle();
