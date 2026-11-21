// Home page: the first six products in the sheet, as cards.
// Which works appear is controlled by row order in content/products.csv.

import { loadProducts } from "../data.js";
import { renderCards } from "../card.js";

const FEATURED = 6;

async function main() {
  const products = await loadProducts();
  renderCards(document.getElementById("homeWorks"), products.slice(0, FEATURED));
}

main();
