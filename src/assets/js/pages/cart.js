// Cart page: one line per product, with quantity stepper, line total and
// remove, then the subtotal and checkout.

import { loadProducts, productUrl, formatPrice } from "../data.js";
import { getCart, setQty, removeFromCart, pruneCart, onCartChange } from "../cart.js";
import { createFrame } from "../image.js";
import { t, bilingual, lookup } from "../i18n.js";
import { currentLang } from "../lang.js";
import { startCheckout } from "../checkout.js";

const THUMB_SIZES = "120px";
const $ = (id) => document.getElementById(id);

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function iconButton(className, labelKey, symbol, onClick) {
  const button = el("button", className, symbol);
  button.type = "button";
  button.setAttribute("aria-label", lookup(labelKey)[currentLang()]);
  button.addEventListener("click", onClick);
  return button;
}

function renderLine({ product, qty }) {
  const link = el("a", "cart-line-photo", createFrame(product.images[0], { sizes: THUMB_SIZES, alt: product.name }));
  link.href = productUrl(product);

  const name = el("a", "cart-line-name", bilingual(product.name, product.nameEn));
  name.href = productUrl(product);

  const stepper = el(
    "div",
    "cart-qty",
    iconButton("cart-qty-button", "cart.decrease", "−", () => setQty(product.code, qty - 1)),
    el("span", "cart-qty-value", String(qty)),
    iconButton("cart-qty-button", "cart.increase", "+", () => setQty(product.code, qty + 1)),
  );

  const remove = el("button", "cart-line-remove", t("cart.remove"));
  remove.type = "button";
  remove.addEventListener("click", () => removeFromCart(product.code));

  return el(
    "li",
    "cart-line",
    link,
    el("div", "cart-line-info", name, el("p", "cart-line-price", formatPrice(product.price)), remove),
    stepper,
    el("p", "cart-line-total", formatPrice(product.price * qty)),
  );
}

async function main() {
  const products = await loadProducts();
  const byCode = new Map(products.map((p) => [p.code, p]));
  pruneCart(new Set(byCode.keys()));

  let lines = [];

  onCartChange(() => {
    lines = getCart()
      .filter((item) => byCode.has(item.code))
      .map((item) => ({ product: byCode.get(item.code), qty: item.qty }));

    $("cartLines").replaceChildren(...lines.map(renderLine));
    $("cartSubtotal").textContent = formatPrice(lines.reduce((sum, l) => sum + l.product.price * l.qty, 0));
    $("cartFull").hidden = lines.length === 0;
    $("cartEmpty").hidden = lines.length > 0;
  });

  $("cartCheckout").addEventListener("click", () =>
    startCheckout(lines.map(({ product, qty }) => ({ code: product.code, name: product.name, price: product.price, qty }))),
  );
}

main();
