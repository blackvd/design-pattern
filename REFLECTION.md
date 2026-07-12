# Reflection Report

## What challenges did I face during the refactor?

The main challenge was deciding *where the cart data should live*. In the
procedural version the cart is a global `let cart = []`, which any function can
touch freely. Moving to the Singleton meant hiding that array inside a closure
so nothing outside could reach it directly. This forced me to rethink small
details: for example, `clearCart` could no longer reassign the array with
`cart = []`, because the private reference had to stay intact — I used
`items.length = 0` instead. A second challenge was implementing "only one
instance can exist." I solved it with lazy initialization: an `instance`
variable starts as `null`, and `getInstance()` creates the cart on the first
call and returns that same object on every call afterward.

## How did using a design pattern improve the code?

The Singleton removed global-scope pollution. The cart data is now fully
encapsulated and can only be modified through the methods I expose, which makes
the state far more predictable and easier to debug. Grouping the operations as
methods on one object also made the code more readable and cohesive than a set
of loose global functions. The guarantee of a single shared instance prevents a
whole class of bugs where two parts of an app accidentally create separate carts
and fall out of sync.

## When would I choose a design pattern over procedural code?

Procedural code is perfectly fine for small scripts and quick prototypes. I
would reach for a design pattern once the project grows — when state must be
protected, shared consistently across modules, or scaled by multiple developers.
The Singleton specifically fits any resource that must be unique: a shopping
cart, a configuration store, a database connection, or a logger.
