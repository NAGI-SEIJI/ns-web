// Product page: product.html?id=<商品コード>

import { loadProducts, queryParam, formatPrice, collectionUrl, TYPE_SET } from "../data.js";
import { initGallery } from "../gallery.js";
import { renderCards } from "../card.js";

// Detail rows, in display order. Empty fields are left out.
const META = [
  ["maker", "Maker"],
  ["size", "Size"],
  ["material", "Material"],
  ["seal", "Seal"],
  ["box", "Box"],
  ["leadTime", "Lead time"],
  ["care", "Care"],
];

const $ = (id) => document.getElementById(id);

function renderEyebrow(product) {
  const eyebrow = $("productEyebrow");
  if (product.collection) {
    const link = document.createElement("a");
    link.href = collectionUrl(product.collection);
    link.textContent = product.collection;
    eyebrow.append(link);
  }
  if (product.type) eyebrow.append(product.collection ? ` · ${product.type}` : product.type);
  eyebrow.hidden = !eyebrow.textContent;
}

function renderMeta(product) {
  const rows = META.filter(([key]) => product[key]).map(([key, label]) => {
    const p = document.createElement("p");
    const k = document.createElement("span");
    k.className = "meta-key";
    k.textContent = label;
    p.append(k, product[key]);
    return p;
  });
  $("productMeta").replaceChildren(...rows);
  $("productMeta").hidden = rows.length === 0;
}

// Blank lines in the sheet separate paragraphs.
function renderDescription(product) {
  const paragraphs = product.description
    .split(/\n\s*\n/)
    .filter((t) => t.trim())
    .map((t) => {
      const p = document.createElement("p");
      p.textContent = t.trim();
      return p;
    });
  $("productDescription").replaceChildren(...paragraphs);
}

// Everything else in the same collection: the other pieces, and the
// whole-set row if there is one (listed first).
function renderRelated(product, products) {
  if (!product.collection) return;
  const others = products
    .filter((p) => p.collection === product.collection && p.code !== product.code)
    .sort((a, b) => (b.type === TYPE_SET) - (a.type === TYPE_SET));
  if (others.length === 0) return;
  $("relatedTitle").textContent = product.collection;
  renderCards($("relatedGrid"), others);
  $("related").hidden = false;
}

async function main() {
  const products = await loadProducts();
  const product = products.find((p) => p.code === queryParam("id"));

  if (!product) {
    $("notFound").hidden = false;
    return;
  }

  document.title = product.name;
  renderEyebrow(product);
  $("productName").textContent = product.name;
  $("productPrice").textContent = formatPrice(product.price);
  renderMeta(product);
  renderDescription(product);
  $("product").hidden = false;
  initGallery(product.images, product.name);
  renderRelated(product, products);
}

main();
