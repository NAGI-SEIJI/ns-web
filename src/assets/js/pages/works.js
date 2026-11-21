// Works page: all products, or one collection (works.html?collection=<name>).
// Within a collection, the whole-set row is listed first.

import { loadProducts, queryParam, TYPE_SET } from "../data.js";
import { renderCards } from "../card.js";
import { t } from "../i18n.js";
import { setTitle } from "../lang.js";

const $ = (id) => document.getElementById(id);

async function main() {
  const products = await loadProducts();
  const collection = queryParam("collection");
  let shown = products;

  if (collection) {
    shown = products
      .filter((p) => p.collection === collection)
      .sort((a, b) => (b.type === TYPE_SET) - (a.type === TYPE_SET));
    $("worksEyebrow").replaceChildren(t("works.collection"));
    $("worksTitle").textContent = collection;
    setTitle(collection);
  }

  renderCards($("worksGrid"), shown);
  $("worksEmpty").hidden = shown.length > 0;
}

main();
