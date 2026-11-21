// Journal list: category tabs filter the entries (journal.html?category=<name>).
// Without JavaScript every entry shows and the tabs are plain links.

import { queryParam } from "../data.js";

const category = queryParam("category") ?? "";
const items = [...document.querySelectorAll("#journalList .journal-item")];

let shown = 0;
for (const item of items) {
  const match = !category || item.dataset.category === category;
  item.hidden = !match;
  if (match) shown++;
}
document.getElementById("journalEmpty").hidden = shown > 0;

document.querySelectorAll("#journalTabs a").forEach((tab) => {
  tab.setAttribute("aria-current", String(tab.dataset.category === category));
});
