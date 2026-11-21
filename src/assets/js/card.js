// Product card: photo, optional type label, name and price, linking to the product.

import { productUrl, formatPrice } from "./data.js";
import { createFrame } from "./image.js";
import { bilingual } from "./i18n.js";

const CARD_SIZES = "(max-width: 960px) 50vw, 33vw";

function text(tag, className, value) {
  const el = document.createElement(tag);
  el.className = className;
  el.append(value);
  return el;
}

export function createCard(product) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = productUrl(product);
  card.title = product.nameEn && product.nameEn !== product.name ? `${product.name} / ${product.nameEn}` : product.name;

  const body = document.createElement("div");
  body.className = "card-body";
  if (product.type) body.append(text("p", "card-label", product.type));
  body.append(
    text("p", "card-name", bilingual(product.name, product.nameEn)),
    text("p", "card-price", formatPrice(product.price)),
  );

  card.append(createFrame(product.images[0], { sizes: CARD_SIZES, alt: product.name }), body);
  return card;
}

export function renderCards(container, products) {
  container.replaceChildren(...products.map(createCard));
}
