/**
 * Part 1 — Procedural Shopping Cart
 * -------------------------------------------------
 * Pure procedural style:
 *   - A global variable holds the cart data.
 *   - Standalone functions operate on that global state.
 */

// Global variable storing the cart data
let cart = [];

/**
 * Add an item to the cart.
 * If the item already exists (same name), its quantity is increased.
 * @param {string} name
 * @param {number} quantity
 * @param {number} price - price per unit
 */
function addItem(name, quantity, price) {
  const existing = cart.find(function (item) {
    return item.name.toLowerCase() === name.toLowerCase();
  });

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ name: name, quantity: quantity, price: price });
  }
}

/**
 * Print every item in the cart and the total price.
 */
function viewCart() {
  if (cart.length === 0) {
    console.log("Cart is empty.");
    return;
  }

  let total = 0;
  cart.forEach(function (item) {
    const lineTotal = item.quantity * item.price;
    total += lineTotal;
    console.log(item.name + " (x" + item.quantity + ") - " + lineTotal.toFixed(2) + " TND");
  });

  console.log("Total: " + total.toFixed(2) + " TND");
}

/**
 * Remove an item from the cart by name.
 * @param {string} name
 */
function removeItem(name) {
  cart = cart.filter(function (item) {
    return item.name.toLowerCase() !== name.toLowerCase();
  });
}

/**
 * Remove all items from the cart.
 */
function clearCart() {
  cart = [];
}

// ------------------- Example usage -------------------
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart();
// Apple (x2) - 3.00 TND
// Orange (x3) - 6.00 TND
// Total: 9.00 TND

console.log("---");

removeItem("Apple");
viewCart();
// Orange (x3) - 6.00 TND
// Total: 6.00 TND
