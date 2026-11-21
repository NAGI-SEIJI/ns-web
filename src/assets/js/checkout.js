// Checkout: hands the cart to the payment provider.
//
// @@PLACEHOLDER@@ Not connected yet; the payment provider is not decided.
// This is the only file that should need to know about the provider.
// It receives the cart lines with current prices, e.g.
//   [{ code: "K-01", name: "…", price: 12000, qty: 2 }]
// and should send the buyer to the provider's hosted checkout page.

export async function startCheckout(lines) {
  console.info("Checkout is not connected to a payment provider yet.", lines);
}
