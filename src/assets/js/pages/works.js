// Works page: all products, or one collection (works.html?collection=<name>).
// Within a collection, the whole-set row is listed first.
//
// The search box filters as you type. It matches names (both languages),
// product code, collection, type, maker and material. The search text is
// kept in the address (?q=...) so a reload or the back button keeps it.

import { loadProducts, queryParam, TYPE_SET } from "../data.js";
import { renderCards } from "../card.js";
import { t } from "../i18n.js";
import { setTitle } from "../lang.js";

const SEARCH_FIELDS = ["name", "nameEn", "code", "collection", "type", "maker", "material"];

const $ = (id) => document.getElementById(id);

// Full-width and half-width forms, and upper and lower case, match each other.
const normalize = (text) => text.normalize("NFKC").toLowerCase();

function searchText(product) {
  return normalize(SEARCH_FIELDS.map((key) => product[key]).join(" "));
}

// Every word typed must appear somewhere in the product's fields.
function matches(entry, words) {
  return words.every((word) => entry.searchText.includes(word));
}

function keepQueryInAddress(query) {
  const url = new URL(location.href);
  if (query) url.searchParams.set("q", query);
  else url.searchParams.delete("q");
  history.replaceState(null, "", url);
}

async function main() {
  const products = await loadProducts();
  const collection = queryParam("collection");
  let base = products;

  if (collection) {
    base = products
      .filter((p) => p.collection === collection)
      .sort((a, b) => (b.type === TYPE_SET) - (a.type === TYPE_SET));
    $("worksEyebrow").replaceChildren(t("works.collection"));
    $("worksTitle").textContent = collection;
    setTitle(collection);
  }

  const indexed = base.map((product) => ({ product, searchText: searchText(product) }));
  const search = $("worksSearch");

  function render() {
    const query = search.value.trim();
    const words = normalize(query).split(/\s+/).filter(Boolean);
    const shown = indexed.filter((entry) => matches(entry, words)).map((entry) => entry.product);
    renderCards($("worksGrid"), shown);
    $("worksEmpty").hidden = shown.length > 0;
    keepQueryInAddress(query);
  }

  search.value = queryParam("q") ?? "";
  search.addEventListener("input", render);
  render();
}

main();
