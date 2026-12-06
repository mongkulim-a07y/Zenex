/* ==========================================================================
   Zenex: store.js (saves data in the browser with localStorage)
   Owner: Im Sopheakmongkul
   --------------------------------------------------------------------------
   localStorage can only save text, so we use:
     JSON.stringify(value)  -> turn an array/object into text before saving
     JSON.parse(text)       -> turn the text back into an array/object

   What we save:
     "zenex_cart"     [ { id: 1, qty: 2 }, ... ]
     "zenex_wishlist" [ 3, 7, 12 ]   (just the product ids)
     "zenex_users"    [ { name, email, password, phone, address }, ... ]   (demo only!)
     "zenex_session"  the email of the logged-in user
     "zenex_orders"   [ { orderId, email, date, items, total, ... }, ... ]
   ========================================================================== */


/* ---------------------------- CART ---------------------------- */

// Get the cart array (an empty array if nothing is saved yet)
function getCart() {
  const text = localStorage.getItem("zenex_cart");
  if (text === null) {
    return [];
  }
  return JSON.parse(text);
}

// Save the cart array, then update the number on the cart icon
function saveCart(cart) {
  localStorage.setItem("zenex_cart", JSON.stringify(cart));
  updateCartCount(); // from layout.js
}

// Add a product to the cart (or add to its quantity if it is already there)
function addToCart(id, qty) {
  const cart = getCart();
  const item = cart.find((item) => item.id === id);

  if (item) {
    item.qty = item.qty + qty;
  } else {
    cart.push({ id: id, qty: qty });
  }
  saveCart(cart);
}

// Change the quantity of one product (never less than 1)
function updateQty(id, qty) {
  if (qty < 1) {
    qty = 1;
  }
  const cart = getCart();
  const item = cart.find((item) => item.id === id);
  if (item) {
    item.qty = qty;
    saveCart(cart);
  }
}

// Remove one product from the cart
function removeFromCart(id) {
  const cart = getCart();
  const newCart = cart.filter((item) => item.id !== id);
  saveCart(newCart);
}

// Empty the cart
function clearCart() {
  saveCart([]);
}

// How many items are in the cart? (for the number on the cart icon)
function getCartCount() {
  let count = 0;
  for (const item of getCart()) {
    count = count + item.qty;
  }
  return count;
}

// The cart with full product details:
// [ { product: {...}, qty: 2, subtotal: 79.98 }, ... ]
function getCartItems() {
  const items = [];
  for (const item of getCart()) {
    const product = getProductById(item.id); // from data.js
    if (product) {
      items.push({
        product: product,
        qty: item.qty,
        subtotal: product.price * item.qty
      });
    }
  }
  return items;
}

// Total price of everything in the cart
function getCartTotal() {
  let total = 0;
  for (const item of getCartItems()) {
    total = total + item.subtotal;
  }
  return total;
}


/* --------------------------- WISHLIST --------------------------- */
// Works like the cart: saved in this browser, no login needed.

// Get the wishlist: an array of product ids, e.g. [3, 7, 12]
function getWishlist() {
  const text = localStorage.getItem("zenex_wishlist");
  if (text === null) {
    return [];
  }
  return JSON.parse(text);
}

function saveWishlist(wishlist) {
  localStorage.setItem("zenex_wishlist", JSON.stringify(wishlist));
  updateWishCount(); // from layout.js
}

// Is this product in the wishlist? (true / false)
function isInWishlist(id) {
  return getWishlist().includes(id);
}

// Add the product if it is not in the wishlist, remove it if it is.
// Returns true if it was added, false if it was removed.
function toggleWishlist(id) {
  const wishlist = getWishlist();

  if (wishlist.includes(id)) {
    saveWishlist(wishlist.filter((itemId) => itemId !== id));
    return false;
  }

  wishlist.push(id);
  saveWishlist(wishlist);
  return true;
}

// The wishlist as full product objects (for showing cards)
function getWishlistProducts() {
  const products = [];
  for (const id of getWishlist()) {
    const product = getProductById(id); // from data.js
    if (product) {
      products.push(product);
    }
  }
  return products;
}


/* --------------------------- ACCOUNTS --------------------------- */
// Demo only: accounts are saved in this browser and are NOT secure.

function getUsers() {
  const text = localStorage.getItem("zenex_users");
  if (text === null) {
    return [];
  }
  return JSON.parse(text);
}

// A simple email check: it must have "@" and "."
function isValidEmail(email) {
  return email.includes("@") && email.includes(".");
}

// Phone is optional. If given: only numbers (a "+" at the start is OK), at least 8 digits
function isValidPhone(phone) {
  const digits = phone.replaceAll(" ", "");
  return digits === "" || (!isNaN(Number(digits)) && digits.length >= 8);
}

// Create an account and log in.
// Returns an error message, or "" (empty text) if everything is OK.
function signUp(name, email, password) {
  email = email.trim().toLowerCase();

  if (name.trim() === "") {
    return "Please enter your name.";
  }
  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }
  if (password.length < 6) {
    return "Password must be at least 6 characters.";
  }

  const users = getUsers();
  const existing = users.find((user) => user.email === email);
  if (existing) {
    return "This email already has an account. Please log in.";
  }

  users.push({ name: name.trim(), email: email, password: password });
  localStorage.setItem("zenex_users", JSON.stringify(users));
  localStorage.setItem("zenex_session", email);
  return "";
}

// Log in. Returns an error message, or "" if everything is OK.
function login(email, password) {
  email = email.trim().toLowerCase();

  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }

  const users = getUsers();
  const user = users.find((user) => user.email === email && user.password === password);
  if (!user) {
    return "Email or password is incorrect.";
  }

  localStorage.setItem("zenex_session", email);
  return "";
}

function logout() {
  localStorage.removeItem("zenex_session");
}

// The logged-in user { name, email, password }, or null if nobody is logged in
function getCurrentUser() {
  const email = localStorage.getItem("zenex_session");
  if (email === null) {
    return null;
  }
  const user = getUsers().find((user) => user.email === email);
  if (!user) {
    return null;
  }
  return user;
}

// Save the personal info of the logged-in user (profile page).
// The email cannot be changed, because orders are linked to it.
// Returns an error message, or "" if everything is OK.
function updateProfile(name, phone, address) {
  name = name.trim();
  phone = phone.trim();
  address = address.trim();

  if (name === "") {
    return "Please enter your name.";
  }

  if (!isValidPhone(phone)) {
    return "Please enter a valid phone number, e.g. 012 345 678.";
  }

  const email = localStorage.getItem("zenex_session");
  const users = getUsers();
  const user = users.find((user) => user.email === email);
  if (!user) {
    return "Please log in again.";
  }

  // user points into the users array, so changing it changes the array
  user.name = name;
  user.phone = phone;
  user.address = address;
  localStorage.setItem("zenex_users", JSON.stringify(users));
  return "";
}


/* ---------------------------- ORDERS ---------------------------- */

function getAllOrders() {
  const text = localStorage.getItem("zenex_orders");
  if (text === null) {
    return [];
  }
  return JSON.parse(text);
}

// Orders of one user, newest first
function getOrders(email) {
  const myOrders = getAllOrders().filter((order) => order.email === email);
  return myOrders.reverse(); // orders are saved oldest first, so reverse them
}

// Turn the cart into an order, save it, empty the cart, and return the order
function placeOrder(name, email, address) {
  const user = getCurrentUser();

  const items = [];
  for (const item of getCartItems()) {
    items.push({
      title: item.product.title,
      price: item.product.price,
      qty: item.qty
    });
  }

  const order = {
    orderId: "ZX-" + Date.now(),     // e.g. ZX-1765000000000 (unique number)
    email: user.email,               // the account that placed the order
    name: name,
    contactEmail: email,
    address: address,
    date: new Date().toLocaleString(),
    items: items,
    total: getCartTotal()
  };

  const orders = getAllOrders();
  orders.push(order);
  localStorage.setItem("zenex_orders", JSON.stringify(orders));

  clearCart();
  return order;
}
