/* Zenex: Cart & Checkout page (cart.html). Owner: Im Sopheakmongkul */

showHeader("cart");
showFooter();


/* --------------------------- SHOW THE CART --------------------------- */

function showCart() {
  const items = getCartItems(); // [ { product, qty, subtotal }, ... ]
  const cartBox = document.getElementById("cart-items");
  const summaryBox = document.getElementById("cart-summary");

  // Empty cart: show a message and hide the checkout form
  if (items.length === 0) {
    cartBox.innerHTML = `
      <div class="empty-box">
        <p>Your cart is empty.</p>
        <a href="shop.html" class="btn btn-primary">Start shopping</a>
      </div>`;
    summaryBox.innerHTML = "";
    document.getElementById("checkout-section").style.display = "none";
    return;
  }

  // One row per product
  let rows = "";
  for (const item of items) {
    const id = item.product.id;
    rows += `
      <article class="cart-row">
        <img src="${item.product.image}" alt="${item.product.alt}" class="cart-img">

        <div class="cart-info">
          <a href="product.html?id=${id}" class="cart-title">${item.product.title}</a>
          <p class="cart-price">${formatPrice(item.product.price)} each</p>
          <button class="cart-remove" onclick="removeItem(${id})"
                  aria-label="Remove ${item.product.title}">Remove</button>
        </div>

        <div class="qty-box">
          <button class="qty-btn" id="dec-${id}" onclick="changeQty(${id}, ${item.qty - 1}, 'dec')"
                  aria-label="Decrease quantity of ${item.product.title}, now ${item.qty}"
                  ${item.qty === 1 ? "disabled" : ""}>−</button>
          <span class="qty-number">${item.qty}</span>
          <button class="qty-btn" id="inc-${id}" onclick="changeQty(${id}, ${item.qty + 1}, 'inc')"
                  aria-label="Increase quantity of ${item.product.title}, now ${item.qty}">+</button>
        </div>

        <p class="cart-subtotal">${formatPrice(item.subtotal)}</p>
      </article>`;
  }
  cartBox.innerHTML = rows;

  // Total + Checkout button
  summaryBox.innerHTML = `
    <div class="cart-summary">
      <p class="cart-total">Total: <strong>${formatPrice(getCartTotal())}</strong></p>
      <button class="btn btn-primary" onclick="checkout()">Checkout</button>
    </div>`;
}

// + and − buttons (updateQty in store.js never goes below 1)
// "button" is "inc" or "dec": showCart() draws new buttons, so we put the
// keyboard focus back on the same one
function changeQty(id, qty, button) {
  updateQty(id, qty);
  showCart();

  let target = document.getElementById(button + "-" + id);
  if (target.disabled) {
    target = document.getElementById("inc-" + id); // − is off at 1
  }
  target.focus();
}

// The last removed line, so "Undo" can put it back: { item, position }
let removedLine = null;

function removeItem(id) {
  const cart = getCart();
  const position = cart.findIndex((item) => item.id === id);
  removedLine = { item: cart[position], position: position };

  removeFromCart(id);
  showCart();

  document.getElementById("cart-undo").innerHTML = `
    <p class="undo-box">
      ${getProductById(id).title} removed.
      <button class="btn btn-outline" id="undo-btn" onclick="undoRemove()">Undo</button>
    </p>`;
  document.getElementById("undo-btn").focus();
}

function undoRemove() {
  const cart = getCart();
  const existing = cart.find((item) => item.id === removedLine.item.id);
  if (!existing) {
    cart.splice(removedLine.position, 0, removedLine.item); // same place as before
    saveCart(cart);
  }
  document.getElementById("cart-undo").innerHTML = "";
  showCart();
  document.getElementById("inc-" + removedLine.item.id).focus();
}


/* ----------------------------- CHECKOUT ----------------------------- */

// Login is needed only here. A guest sees the login popup first;
// after login the popup calls showCheckoutForm for us. The cart is kept.
function checkout() {
  if (getCurrentUser()) {
    showCheckoutForm();
  } else {
    openLoginPopup(showCheckoutForm); // no () : we pass the function itself
  }
}

function showCheckoutForm() {
  const user = getCurrentUser();
  const section = document.getElementById("checkout-section");

  section.style.display = "block";

  // Fill in the name, email and address from the account (the user can change them).
  // The address comes from the profile page; it is empty if never saved.
  document.getElementById("checkout-name").value = user.name;
  document.getElementById("checkout-email").value = user.email;
  document.getElementById("checkout-address").value = user.address || "";

  // Go to the first empty field, or to the heading if everything is filled in
  let target = "checkout-title";
  for (const id of ["checkout-name", "checkout-email", "checkout-address"]) {
    if (document.getElementById(id).value === "") {
      target = id;
      break;
    }
  }
  section.scrollIntoView();
  document.getElementById(target).focus();
}

function submitCheckout(event) {
  event.preventDefault(); // stop the form from reloading the page

  const name = document.getElementById("checkout-name").value.trim();
  const email = document.getElementById("checkout-email").value.trim();
  const address = document.getElementById("checkout-address").value.trim();

  // Check every field and show a message under each wrong one (layout.js)
  const ok = checkFields([
    ["checkout-name", name !== "" ? "" : "Please enter your full name."],
    ["checkout-email", isValidEmail(email) ? "" : "Please enter a valid email address."],
    ["checkout-address", address !== "" ? "" : "Please enter your delivery address."]
  ]);
  if (!ok) {
    return;
  }

  // Everything is OK: save the order (this also empties the cart)
  const order = placeOrder(name, email, address);

  // Hide the cart and the form, show the confirmation
  document.getElementById("checkout-form").reset();
  document.getElementById("checkout-section").style.display = "none";
  document.getElementById("cart-items").innerHTML = "";
  document.getElementById("cart-summary").innerHTML = "";
  document.getElementById("cart-undo").innerHTML = "";

  const confirmation = document.getElementById("order-confirmation");
  confirmation.innerHTML = `
    <div class="confirm-box">
      <h2 id="confirm-title" tabindex="-1">Thank you, ${escapeHTML(order.name)}!</h2>
      <p>Your order has been placed.</p>
      <p class="confirm-id">Order ID: <strong>${order.orderId}</strong></p>
      <p>Total: <strong>${formatPrice(order.total)}</strong> · ${formatDate(order)}</p>
      <div class="confirm-actions">
        <a href="history.html" class="btn btn-primary">View purchase history</a>
        <a href="shop.html" class="btn btn-outline">Continue shopping</a>
      </div>
    </div>`;
  confirmation.style.display = "block";
  document.getElementById("confirm-title").focus();
}


/* ------------------------------ START ------------------------------ */

showCart();
