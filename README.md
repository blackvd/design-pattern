# Shopping Cart — Procedural vs. Singleton

A simple JavaScript shopping cart built two ways: first with plain procedural
programming, then refactored using the **Singleton** design pattern.

## Files

| File | Description |
|------|-------------|
| `cart-procedural.js` | Part 1 — procedural version using a global variable and standalone functions. |
| `cart-singleton.js`  | Part 2 — refactored with the Singleton pattern (one encapsulated instance). |
| `REFLECTION.md`      | Short reflection report. |

## Features

- Add items (name, quantity, price) — merges quantity if the item already exists
- View all items with per-line and total price (formatted in TND)
- Remove an item by name
- Clear the whole cart

## How to run

Requires [Node.js](https://nodejs.org/).

```bash
node cart-procedural.js
node cart-singleton.js
```

## Expected output

```
Apple (x2) - 3.00 TND
Orange (x3) - 6.00 TND
Total: 9.00 TND
---
Orange (x3) - 6.00 TND
Total: 6.00 TND
```
