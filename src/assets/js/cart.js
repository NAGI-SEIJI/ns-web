// Cart, kept in the browser (localStorage) so it survives reloads.
//
// Only product codes and quantities are stored. Names and prices always
// come from the current product list, so an edited price never goes
// stale, and a product that is removed or hidden drops out of the cart.
//
// Loaded on every page: it also keeps the count on the header cart icon
// up to date, including when the cart changes in another tab.

const KEY = "cart";
const MAX_QTY = 99;
const CHANGE = "cartchange";

// [{ code, qty }]
export function getCart() {
  try {
    const items = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(items) ? items.filter((i) => i && typeof i.code === "string" && i.qty > 0) : [];
  } catch (e) {
    return [];
  }
}

function save(items) {
  try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
  document.dispatchEvent(new CustomEvent(CHANGE));
}

const clamp = (qty) => Math.max(0, Math.min(MAX_QTY, Math.floor(qty)));

export function setQty(code, qty) {
  const items = getCart().filter((i) => i.code !== code);
  const n = clamp(qty);
  if (n > 0) {
    const old = getCart().findIndex((i) => i.code === code);
    // Keep the item where it was in the list.
    items.splice(old === -1 ? items.length : old, 0, { code, qty: n });
  }
  save(items);
}

export function addToCart(code, qty = 1) {
  const current = getCart().find((i) => i.code === code)?.qty ?? 0;
  setQty(code, current + qty);
}

export function removeFromCart(code) {
  setQty(code, 0);
}

// Drops items whose product no longer exists (or is hidden).
export function pruneCart(knownCodes) {
  const items = getCart();
  const kept = items.filter((i) => knownCodes.has(i.code));
  if (kept.length !== items.length) save(kept);
}

export function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

// Calls fn now and whenever the cart changes (in this tab or another).
export function onCartChange(fn) {
  document.addEventListener(CHANGE, fn);
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) fn();
  });
  fn();
}

// ---------- Header cart count ----------
onCartChange(() => {
  const badge = document.getElementById("cartCount");
  if (!badge) return;
  const n = cartCount();
  badge.textContent = String(n);
  badge.hidden = n === 0;
});
