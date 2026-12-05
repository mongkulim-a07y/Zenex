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
          <button class="cart-remove" onclick="removeItem(${id})">Remove</button>
        </div>

        <div class="qty-box">
          <button class="qty-btn" onclick="changeQty(${id}, ${item.qty - 1})" aria-label="Decrease quantity">−</button>
          <span class="qty-number">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${id}, ${item.qty + 1})" aria-label="Increase quantity">+</button>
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
function changeQty(id, qty) {
  updateQty(id, qty);
  showCart();
}

function removeItem(id) {
  removeFromCart(id);
  showCart();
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
  document.getElementById("checkout-address").focus();
}

function submitCheckout(event) {
  event.preventDefault(); // stop the form from reloading the page

  const name = document.getElementById("checkout-name").value.trim();
  const email = document.getElementById("checkout-email").value.trim();
  const address = document.getElementById("checkout-address").value.trim();

  const nameError = document.getElementById("checkout-name-error");
  const emailError = document.getElementById("checkout-email-error");
  const addressError = document.getElementById("checkout-address-error");

  // Check every field and show a message under each wrong one
  let isOk = true;

  if (name === "") {
    nameError.textContent = "Please enter your full name.";
    isOk = false;
  } else {
    nameError.textContent = "";
  }

  if (!isValidEmail(email)) {
    emailError.textContent = "Please enter a valid email address.";
    isOk = false;
  } else {
    emailError.textContent = "";
  }

  if (address === "") {
    addressError.textContent = "Please enter your delivery address.";
    isOk = false;
  } else {
    addressError.textContent = "";
  }

  if (!isOk) {
    return;
  }

  // Everything is OK: save the order (this also empties the cart)
  const order = placeOrder(name, email, address);

  // Hide the cart and the form, show the confirmation
  document.getElementById("checkout-form").reset();
  document.getElementById("checkout-section").style.display = "none";
  document.getElementById("cart-items").innerHTML = "";
  document.getElementById("cart-summary").innerHTML = "";

  const confirmation = document.getElementById("order-confirmation");
  confirmation.innerHTML = `
    <div class="confirm-box">
      <h2>Thank you, ${order.name}!</h2>
      <p>Your order has been placed.</p>
      <p class="confirm-id">Order ID: <strong>${order.orderId}</strong></p>
      <p>Total: <strong>${formatPrice(order.total)}</strong> · ${order.date}</p>
      <div class="confirm-actions">
        <a href="history.html" class="btn btn-primary">View purchase history</a>
        <a href="shop.html" class="btn btn-outline">Continue shopping</a>
      </div>
    </div>`;
  confirmation.style.display = "block";
}


/* ------------------------------ START ------------------------------ */

showCart();
