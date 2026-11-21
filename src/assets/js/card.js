// Product card: photo, optional type label, name and price, linking to the product.

import { productUrl, formatPrice } from "./data.js";
import { createFrame } from "./image.js";

const CARD_SIZES = "(max-width: 960px) 50vw, 33vw";

function text(tag, className, value) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = value;
  return el;
}

export function createCard(product) {
  const card = document.createElement("a");
  card.className = "card";
  card.href = productUrl(product);

  const body = document.createElement("div");
  body.className = "card-body";
  if (product.type) body.append(text("p", "card-label", product.type));
  body.append(text("p", "card-name", product.name), text("p", "card-price", formatPrice(product.price)));

  card.append(createFrame(product.images[0], { sizes: CARD_SIZES, alt: product.name }), body);
  return card;
}

export function renderCards(container, products) {
  container.replaceChildren(...products.map(createCard));
}
