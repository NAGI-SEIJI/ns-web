// Product page: product.html?id=<商品コード>

import { loadProducts, queryParam, formatPrice, collectionUrl, TYPE_SET } from "../data.js";
import { initGallery } from "../gallery.js";
import { renderCards } from "../card.js";
import { t, bilingual, bilingualBlock } from "../i18n.js";
import { setTitle } from "../lang.js";
import { addToCart } from "../cart.js";

// Names longer than this (in characters, either language) get a smaller title.
const LONG_NAME = 24;

// Detail rows, in display order. Empty fields are left out.
// Labels come from i18n.js ("meta.<field>").
const META = ["maker", "size", "material", "seal", "box", "leadTime", "care"];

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
  const rows = META.filter((key) => product[key]).map((key) => {
    const p = document.createElement("p");
    const k = document.createElement("span");
    k.className = "meta-key";
    k.append(t(`meta.${key}`));
    p.append(k, product[key]);
    return p;
  });
  $("productMeta").replaceChildren(...rows);
  $("productMeta").hidden = rows.length === 0;
}

// Blank lines in the sheet separate paragraphs.
function paragraphs(text) {
  return text
    .split(/\n\s*\n/)
    .filter((part) => part.trim())
    .map((part) => {
      const p = document.createElement("p");
      p.textContent = part.trim();
      return p;
    });
}

function renderDescription(product) {
  $("productDescription").replaceChildren(bilingualBlock(product.description, product.descriptionEn, paragraphs));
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

// Adds one per click; quantities are changed on the cart page.
// The button briefly confirms, then returns to its label.
function initAddToCart(product) {
  const button = $("addToCart");
  const label = [...button.childNodes];
  let timer;
  button.addEventListener("click", () => {
    addToCart(product.code);
    button.replaceChildren(t("product.added"));
    clearTimeout(timer);
    timer = setTimeout(() => button.replaceChildren(...label), 1600);
  });
}

async function main() {
  const products = await loadProducts();
  const product = products.find((p) => p.code === queryParam("id"));

  if (!product) {
    $("notFound").hidden = false;
    return;
  }

  setTitle(product.name, product.nameEn);
  renderEyebrow(product);
  $("productName").replaceChildren(bilingual(product.name, product.nameEn));
  $("productName").classList.toggle("is-long", Math.max(product.name.length, product.nameEn.length) > LONG_NAME);
  $("productPrice").textContent = formatPrice(product.price);
  renderMeta(product);
  renderDescription(product);
  $("product").hidden = false;
  initGallery(product.images, product.name);
  initAddToCart(product);
  renderRelated(product, products);
}

main();
