/**
 * Part 2 — Shopping Cart refactored with the SINGLETON pattern
 * ------------------------------------------------------------
 * Goal: guarantee that only ONE cart instance can ever exist.
 * No matter how many times we call ShoppingCart() / getInstance(),
 * every caller receives the exact same object.
 *
 * The cart data is now private (encapsulated inside the closure /
 * instance) instead of living in a global variable.
 */

const ShoppingCart = (function () {
  // Holds the single shared instance
  let instance = null;

  // Private constructor that builds the actual cart object
  function createCart() {
    // Private state — not accessible from outside
    const items = [];

    return {
      addItem(name, quantity, price) {
        const existing = items.find(
          (item) => item.name.toLowerCase() === name.toLowerCase()
        );
        if (existing) {
          existing.quantity += quantity;
        } else {
          items.push({ name, quantity, price });
        }
        return this; // allows method chaining
      },

      viewCart() {
        if (items.length === 0) {
          console.log("Cart is empty.");
          return;
        }
        let total = 0;
        items.forEach((item) => {
          const lineTotal = item.quantity * item.price;
          total += lineTotal;
          console.log(
            `${item.name} (x${item.quantity}) - ${lineTotal.toFixed(2)} TND`
          );
        });
        console.log(`Total: ${total.toFixed(2)} TND`);
        return this;
      },

      removeItem(name) {
        const index = items.findIndex(
          (item) => item.name.toLowerCase() === name.toLowerCase()
        );
        if (index !== -1) items.splice(index, 1);
        return this;
      },

      clearCart() {
        items.length = 0; // empties the array while keeping the reference
        return this;
      },
    };
  }

  return {
    /**
     * Returns the one and only cart instance,
     * creating it on first call (lazy initialization).
     */
    getInstance() {
      if (!instance) {
        instance = createCart();
      }
      return instance;
    },
  };
})();

// ------------------- Example usage -------------------
const cart = ShoppingCart.getInstance();
cart.addItem("Apple", 2, 1.5);
cart.addItem("Orange", 3, 2.0);
cart.viewCart();
// Apple (x2) - 3.00 TND
// Orange (x3) - 6.00 TND
// Total: 9.00 TND

console.log("---");

cart.removeItem("Apple");
cart.viewCart();
// Orange (x3) - 6.00 TND
// Total: 6.00 TND

console.log("---");

// Proof that it is a Singleton:
const anotherCart = ShoppingCart.getInstance();
console.log("Same instance?", cart === anotherCart); // true
anotherCart.addItem("Banana", 5, 1.0);
cart.viewCart(); // shows the Banana too — both variables point to one cart
