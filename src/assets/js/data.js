// Product data: loads the product list built from content/products.csv.

import { BASE } from "./config.js";

const PRODUCTS_URL = `${BASE}data/products.json`;

// The 区分 value that marks a row selling a whole collection as one item.
export const TYPE_SET = "セット";

let cache;

export function loadProducts() {
  cache ??= fetch(PRODUCTS_URL).then((res) => {
    if (!res.ok) throw new Error(`Could not load products (${res.status})`);
    return res.json();
  });
  return cache;
}

export function productUrl(product) {
  return `${BASE}product.html?id=${encodeURIComponent(product.code)}`;
}

export function collectionUrl(name) {
  return `${BASE}works.html?collection=${encodeURIComponent(name)}`;
}

export function formatPrice(yen) {
  return "¥" + yen.toLocaleString("ja-JP");
}

export function queryParam(name) {
  return new URLSearchParams(location.search).get(name);
}
