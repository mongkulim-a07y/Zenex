/* ==========================================================================
   Zenex: layout.js (shared by every page)
   Owner: Im Sopheakmongkul
   --------------------------------------------------------------------------
   Every page script starts with:
       showHeader("shop");   // the name of the current page
       showFooter();

   Functions you can use on any page:
     formatPrice(12.5)            -> "$12.50"
     formatDate(order)            -> "6 Dec 2026, 14:30"
     escapeHTML(text)             -> use on anything the user typed
     setFieldError(id, message)   -> error under one form field
     checkFields(list)            -> check several fields at once
     createWishButton(product)    -> HTML text of the heart button
     createProductCard(product)   -> HTML text of one product card
     handleAddToCart(id)          -> adds 1 item and shows a message
     handleWishlist(id, button)   -> heart button: add to / remove from wishlist
     showMessage("Saved!")        -> small message at the bottom of the screen
     openLoginPopup(afterLogin)   -> login / sign-up popup
     updateCartCount()            -> refresh the number on the cart icon
   ========================================================================== */


/* ---------------------------- HELPERS ---------------------------- */

function formatPrice(price) {
  return "$" + price.toFixed(2);
}

// The order ID is "ZX-" + the time it was made, so we read the date from it
function formatDate(order) {
  const time = new Date(Number(order.orderId.slice(3)));
  return time.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });
}

// Turn < > & " into harmless text, so a name like "<b>" is shown as typed
function escapeHTML(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}


/* --------------------------- FORM ERRORS --------------------------- */

// Show (or clear, with "") the error of one field.
// The field needs a <p class="form-error" id="FIELDID-error"> under it.
// aria-invalid and aria-describedby let screen readers hear the error.
function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const errorId = inputId + "-error";
  document.getElementById(errorId).textContent = message;

  // data-help="..." is the id of a grey hint that belongs to the field
  let described = input.dataset.help || "";
  if (message !== "") {
    input.setAttribute("aria-invalid", "true");
    described = errorId + " " + described;
  } else {
    input.removeAttribute("aria-invalid");
  }
  input.setAttribute("aria-describedby", described.trim());
}

// checks is a list of [inputId, message], message "" means the field is OK.
// Shows every error, moves to the first wrong field, returns true if all OK.
function checkFields(checks) {
  let firstWrong = null;
  for (const [inputId, message] of checks) {
    setFieldError(inputId, message);
    if (message !== "" && firstWrong === null) {
      firstWrong = inputId;
    }
  }
  if (firstWrong !== null) {
    document.getElementById(firstWrong).focus();
    return false;
  }
  return true;
}


/* ----------------------------- HEADER ----------------------------- */

// The page we are on (remembered so the header can be redrawn after login)
let currentPage = "";

// activePage: "index", "shop", "product", "cart", "history",
//             or a category id like "electronics" (on the shop page)
function showHeader(activePage) {
  currentPage = activePage;
  const user = getCurrentUser();

  // Menu links: Home (mobile only), the 4 categories, Orders
  let links = `
    <li class="mobile-only"><a href="index.html" class="nav-link">Home</a></li>
    <li class="mobile-only"><a href="shop.html?focus=search" class="nav-link">Search</a></li>`;
  for (const category of CATEGORIES) {
    let activeClass = "";
    let current = "";
    if (category.id === activePage) {
      activeClass = " active";
      current = ` aria-current="page"`;
    }
    links += `<li><a href="shop.html?cat=${category.id}" class="nav-link${activeClass}"${current}>${category.label}</a></li>`;
  }
  let ordersClass = "";
  let ordersCurrent = "";
  if (activePage === "history") {
    ordersClass = " active";
    ordersCurrent = ` aria-current="page"`;
  }
  links += `<li><a href="history.html" class="nav-link${ordersClass}"${ordersCurrent}>Orders</a></li>`;

  // "All Products" pill is filled blue on the shop page
  let pillClass = "btn btn-outline btn-pill";
  let pillCurrent = "";
  if (activePage === "shop") {
    pillClass = "btn btn-primary btn-pill";
    pillCurrent = ` aria-current="page"`;
  }

  // Account: guest -> person icon, logged in -> first letter + small menu
  let account = "";
  if (user) {
    const letter = escapeHTML(user.name.charAt(0).toUpperCase());
    account = `
      <button class="avatar avatar-user" id="account-btn" onclick="toggleAccountMenu()"
              aria-label="Account menu" aria-expanded="false" aria-controls="account-menu">${letter}</button>
      <div class="account-menu" id="account-menu">
        <p class="account-name">${escapeHTML(user.name)}</p>
        <p class="account-email">${escapeHTML(user.email)}</p>
        <a href="profile.html">My profile</a>
        <a href="profile.html?tab=wishlist">Wishlist</a>
        <a href="history.html">Purchase history</a>
        <button onclick="logoutUser()">Log out</button>
      </div>`;
  } else {
    account = `
      <button class="avatar" onclick="openLoginPopup()" aria-label="Log in or sign up">
        <img src="assets/images/icons/user.svg" alt="">
      </button>`;
  }

  // "Skip to content" jumps to <main>
  const main = document.querySelector("main");
  main.id = "main";
  main.tabIndex = -1;

  document.getElementById("site-header").innerHTML = `
    <a href="#main" class="skip-link">Skip to content</a>
    <div class="topbar">
      <div class="container topbar-inner">
        <div class="topbar-side">
          <p><span class="grey">Open online:</span> <strong>24 hours, 7 days</strong></p>
        </div>
        <p>
          <span class="grey">Browse freely, log in only when you check out.</span>
          <a href="shop.html" class="topbar-link">Shop now</a>
        </p>
        <div class="topbar-side topbar-right">
          <a href="history.html">Track your orders</a>
          <a href="https://www.facebook.com/" target="_blank"><img src="assets/images/icons/facebook.svg" alt="Facebook"></a>
          <a href="https://www.instagram.com/" target="_blank"><img src="assets/images/icons/instagram.svg" alt="Instagram"></a>
        </div>
      </div>
    </div>

    <div class="container header-inner">
      <a href="index.html" class="logo">
        <img src="assets/images/icons/logo.svg" alt=""> Zenex
      </a>

      <nav class="nav" id="nav">
        <ul class="nav-links">${links}</ul>
        <a href="shop.html" class="${pillClass}"${pillCurrent}>All Products</a>
      </nav>

      <div class="header-icons">
        <a href="shop.html?focus=search" class="icon-btn search-btn"><img src="assets/images/icons/search.svg" alt="Search"></a>
        <a href="profile.html?tab=wishlist" class="icon-btn">
          <img src="assets/images/icons/heart.svg" alt="Wishlist">
          <span class="cart-count" id="wish-count">0</span>
        </a>
        <a href="cart.html" class="icon-btn">
          <img src="assets/images/icons/cart.svg" alt="Cart">
          <span class="cart-count" id="cart-count">0</span>
        </a>
        <div class="account">${account}</div>
        <button class="menu-btn" id="menu-btn" onclick="toggleMenu()"
                aria-label="Menu" aria-expanded="false" aria-controls="nav">☰</button>
      </div>
    </div>`;

  updateCartCount();
  updateWishCount();
}

// Show the number of items on the cart icon
function updateCartCount() {
  const countElement = document.getElementById("cart-count");
  if (countElement) {
    countElement.textContent = getCartCount();
    countElement.hidden = getCartCount() === 0; // no "0" bubble
  }
}

// Show the number of products on the heart (wishlist) icon
function updateWishCount() {
  const countElement = document.getElementById("wish-count");
  if (countElement) {
    countElement.textContent = getWishlist().length;
    countElement.hidden = getWishlist().length === 0;
  }
}

// Mobile: open / close the menu
// (classList.toggle adds the class "open" if it is missing, or removes it)
function toggleMenu() {
  const isOpen = document.getElementById("nav").classList.toggle("open");
  document.getElementById("menu-btn").setAttribute("aria-expanded", isOpen);
}

// Logged in: open / close the small account menu under the avatar
function toggleAccountMenu() {
  const menu = document.getElementById("account-menu");
  const isOpen = menu.style.display !== "block";
  if (isOpen) {
    menu.style.display = "block";
  } else {
    menu.style.display = "none";
  }
  document.getElementById("account-btn").setAttribute("aria-expanded", isOpen);
}

// Escape closes an open menu and goes back to its button
document.addEventListener("keydown", function (event) {
  if (event.key !== "Escape") {
    return;
  }
  const nav = document.getElementById("nav");
  if (nav && nav.classList.contains("open")) {
    toggleMenu();
    document.getElementById("menu-btn").focus();
  }
  const menu = document.getElementById("account-menu");
  if (menu && menu.style.display === "block") {
    toggleAccountMenu();
    document.getElementById("account-btn").focus();
  }
});

function logoutUser() {
  logout();                // from store.js
  location.reload();       // reload the page so it shows the guest view
}


/* ----------------------------- FOOTER ----------------------------- */

function showFooter() {
  let categoryLinks = "";
  for (const category of CATEGORIES) {
    categoryLinks += `<li><a href="shop.html?cat=${category.id}">${category.label}</a></li>`;
  }

  document.getElementById("site-footer").innerHTML = `
    <div class="container newsletter">
      <div>
        <h2>Sign up to our newsletter.</h2>
        <p>Be the first to hear about new products and offers.</p>
      </div>
      <form class="newsletter-form" onsubmit="submitNewsletter(event)" novalidate>
        <input type="email" id="newsletter-email" autocomplete="email" placeholder="Your email"
               aria-label="Email address">
        <button type="submit" class="btn btn-primary">Subscribe</button>
        <p class="form-error" id="newsletter-email-error"></p>
      </form>
    </div>

    <div class="container">
    <div class="footer-columns">
      <div>
        <h3 class="footer-title">Shop</h3>
        <ul class="footer-links">
          <li><a href="shop.html">All products</a></li>
          ${categoryLinks}
        </ul>
      </div>
      <div>
        <h3 class="footer-title">Your account</h3>
        <ul class="footer-links">
          <li><a href="cart.html">Cart &amp; checkout</a></li>
          <li><a href="history.html">Purchase history</a></li>
        </ul>
      </div>
      <div>
        <h3 class="footer-title">About Zenex</h3>
        <p>A clean, mobile-first store for students and busy shoppers: everyday goods in four categories, all in one place.</p>
      </div>
      <div>
        <h3 class="footer-title">Project</h3>
        <p>Fundamental Web Design<br>Class DS-G3 · Group 3</p>
      </div>
    </div>
    </div>

    <div class="container">
    <div class="footer-bottom">
      <p>&copy; 2026 Zenex. Student project.</p>
      <!-- Social media icons, between the two texts -->
      <ul class="footer-social">
        <li><a href="https://www.facebook.com/" target="_blank"><img src="assets/images/icons/social-facebook.svg" alt="Facebook"></a></li>
        <li><a href="https://www.instagram.com/" target="_blank"><img src="assets/images/icons/social-instagram.svg" alt="Instagram"></a></li>
        <li><a href="https://telegram.org/" target="_blank"><img src="assets/images/icons/social-telegram.svg" alt="Telegram"></a></li>
        <li><a href="https://www.tiktok.com/" target="_blank"><img src="assets/images/icons/social-tiktok.svg" alt="TikTok"></a></li>
      </ul>
      <p>Demo store: no real payments, and accounts are saved only in this browser.</p>
    </div>
    </div>`;
}

// Newsletter (demo): check the email, then say thank you. Nothing is sent.
function submitNewsletter(event) {
  event.preventDefault(); // stop the form from reloading the page

  const input = document.getElementById("newsletter-email");

  let message = "";
  if (!isValidEmail(input.value)) {
    message = "Please enter a valid email address.";
  }
  if (!checkFields([["newsletter-email", message]])) {
    return;
  }
  input.value = "";
  showMessage("Thanks for subscribing! (Demo only: no emails are sent.)");
}


/* -------------------------- PRODUCT CARD -------------------------- */

// Returns the HTML text of the heart button.
// data-wish-id lets us update every heart of the same product at once.
// aria-pressed tells screen readers if it is saved.
function createWishButton(product, extraClass) {
  const saved = isInWishlist(product.id);
  let classes = "wish-btn";
  if (extraClass) {
    classes += " " + extraClass;
  }
  if (saved) {
    classes += " saved";
  }
  return `<button type="button" class="${classes}" data-wish-id="${product.id}"
    onclick="handleWishlist(${product.id}, this)" aria-pressed="${saved}"
    aria-label="Save ${product.title} to wishlist">${saved ? "♥" : "♡"}</button>`;
}

// Returns the HTML text of one product card.
// Use it like: grid.innerHTML += createProductCard(product);
function createProductCard(product) {
  // stock 0 = out of stock: the card is faded and the button becomes "Notify me"
  const inStock = product.stock > 0;

  let stockLine = `<p class="card-stock in-stock">In stock</p>`;
  let button = `<button class="btn btn-outline btn-full" onclick="handleAddToCart(${product.id})"
              aria-label="Add to Cart: ${product.title}">Add to Cart</button>`;
  if (!inStock) {
    stockLine = `<p class="card-stock">Out of stock</p>`;
    button = `<button class="btn btn-outline btn-full" onclick="handleNotify(this)"
              aria-label="Notify me when ${product.title} is back"><img src="assets/images/icons/bell.svg" alt="" class="btn-icon"> Notify me</button>`;
  }

  return `
    <article class="card${inStock ? "" : " out-of-stock"}">
      <!-- picture, category pill and heart are layered on top of each other -->
      <div class="card-media">
        <!-- the title link below is the one for keyboards and screen readers -->
        <a href="product.html?id=${product.id}" tabindex="-1" aria-hidden="true">
          <img src="${product.image}" alt="${product.alt}" class="card-img">
        </a>
        <p class="card-category">${getCategoryLabel(product.category)}</p>
        ${createWishButton(product)}
      </div>
      <a href="product.html?id=${product.id}" class="card-link">
        <h3 class="card-title">${product.title}</h3>
      </a>
      <p class="card-price">${formatPrice(product.price)}</p>
      ${stockLine}
      ${button}
    </article>`;
}

// "Notify me" button on an out-of-stock card (demo: nothing is sent)
function handleNotify(button) {
  button.textContent = "We'll notify you";
  button.disabled = true;
}

// Called by every "Add to Cart" button on the product cards
function handleAddToCart(id) {
  addToCart(id, 1); // from store.js
  const product = getProductById(id);
  showMessage(product.title + " added to cart.");
}

// Called by every heart button. "button" is the heart that was clicked
// (we pass it with  onclick="handleWishlist(3, this)").
function handleWishlist(id, button) {
  const added = toggleWishlist(id); // from store.js
  const product = getProductById(id);

  // The same product can be on the page twice, so update all its hearts
  for (const heart of document.querySelectorAll(`[data-wish-id="${id}"]`)) {
    heart.textContent = added ? "♥" : "♡";
    heart.classList.toggle("saved", added);
    heart.setAttribute("aria-pressed", added);
  }

  if (added) {
    showMessage(product.title + " saved to your wishlist.");
  } else {
    showMessage(product.title + " removed from your wishlist.");
  }

  // On the profile page, redraw the wishlist so the removed card disappears,
  // then give the keyboard focus a new place to be
  if (currentPage === "profile") {
    showWishlist(); // from pages/profile.js
    const next = document.querySelector("#wish-grid .wish-btn, #wish-grid .empty-box a");
    if (next) {
      next.focus();
    }
  }
}


/* ----------------------- MESSAGE (TOAST) ----------------------- */

// Shows a small black message at the bottom for 3 seconds
let messageTimer = null;

function showMessage(text) {
  const box = document.getElementById("message");
  box.textContent = text;

  clearTimeout(messageTimer); // an older message must not hide this one early
  messageTimer = setTimeout(function () {
    box.textContent = "";
  }, 3000);
}


/* ---------------------- LOGIN / SIGN-UP POPUP ---------------------- */

// What to do after a successful login (for example: show the checkout form).
// If it stays null, the page simply reloads.
let afterLoginAction = null;

function openLoginPopup(afterLogin) {
  afterLoginAction = afterLogin || null;
  // Start with empty forms and no old errors
  document.getElementById("login-form").reset();
  document.getElementById("signup-form").reset();
  for (const id of ["login-email", "login-password", "signup-name", "signup-email", "signup-password"]) {
    setFieldError(id, "");
  }
  showLoginForm();
  document.getElementById("login-popup").showModal(); // built into <dialog>
  document.getElementById("login-email").focus();
}

function closeLoginPopup() {
  document.getElementById("login-popup").close();
}

// Switch between the "Log in" and "Sign up" tabs
function showLoginForm() {
  document.getElementById("login-form").style.display = "block";
  document.getElementById("signup-form").style.display = "none";
  document.getElementById("tab-login").classList.add("active");
  document.getElementById("tab-signup").classList.remove("active");
  document.getElementById("tab-login").setAttribute("aria-pressed", "true");
  document.getElementById("tab-signup").setAttribute("aria-pressed", "false");
}

function showSignupForm() {
  document.getElementById("login-form").style.display = "none";
  document.getElementById("signup-form").style.display = "block";
  document.getElementById("tab-signup").classList.add("active");
  document.getElementById("tab-login").classList.remove("active");
  document.getElementById("tab-signup").setAttribute("aria-pressed", "true");
  document.getElementById("tab-login").setAttribute("aria-pressed", "false");
}

function submitLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const ok = checkFields([
    ["login-email", isValidEmail(email) ? "" : "Please enter a valid email address."],
    ["login-password", password !== "" ? "" : "Please enter your password."]
  ]);
  if (!ok) {
    return;
  }

  const error = login(email, password); // from store.js
  if (error !== "") {
    checkFields([["login-password", error]]);
    return;
  }
  loginSuccess();
}

function submitSignup(event) {
  event.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  const ok = checkFields([
    ["signup-name", name.trim() !== "" ? "" : "Please enter your name."],
    ["signup-email", isValidEmail(email) ? "" : "Please enter a valid email address."],
    ["signup-password", password.length >= 6 ? "" : "Password must be at least 6 characters."]
  ]);
  if (!ok) {
    return;
  }

  const error = signUp(name, email, password); // from store.js
  if (error !== "") {
    checkFields([["signup-email", error]]); // the email is already used
    return;
  }
  loginSuccess();
}

function loginSuccess() {
  closeLoginPopup();
  if (afterLoginAction) {
    showHeader(currentPage); // redraw the header so it shows the user's avatar
    afterLoginAction();      // e.g. show the checkout form
  } else {
    location.reload();
  }
}

// The popup and message box go into <div id="popup-area"> (on every page)
document.getElementById("popup-area").innerHTML = `
  <dialog class="popup-box" id="login-popup" aria-label="Log in or sign up">
      <button class="popup-close" onclick="closeLoginPopup()" aria-label="Close">&times;</button>

      <div class="popup-tabs">
        <button class="tab active" id="tab-login" onclick="showLoginForm()" aria-pressed="true">Log in</button>
        <button class="tab" id="tab-signup" onclick="showSignupForm()" aria-pressed="false">Sign up</button>
      </div>
      <p class="popup-intro">Log in or create an account. Your cart will be kept.</p>

      <form id="login-form" class="fade-in" onsubmit="submitLogin(event)" novalidate>
        <div class="form-group">
          <label for="login-email">Email</label>
          <input type="email" id="login-email" autocomplete="email">
          <p class="form-error" id="login-email-error"></p>
        </div>
        <div class="form-group">
          <label for="login-password">Password</label>
          <input type="password" id="login-password" autocomplete="current-password">
          <p class="form-error" id="login-password-error"></p>
        </div>
        <button type="submit" class="btn btn-primary btn-full">Log in</button>
      </form>

      <form id="signup-form" class="fade-in" onsubmit="submitSignup(event)" novalidate>
        <div class="form-group">
          <label for="signup-name">Full name</label>
          <input type="text" id="signup-name" autocomplete="name">
          <p class="form-error" id="signup-name-error"></p>
        </div>
        <div class="form-group">
          <label for="signup-email">Email</label>
          <input type="email" id="signup-email" autocomplete="email">
          <p class="form-error" id="signup-email-error"></p>
        </div>
        <div class="form-group">
          <label for="signup-password">Password (at least 6 characters)</label>
          <input type="password" id="signup-password" autocomplete="new-password">
          <p class="form-error" id="signup-password-error"></p>
        </div>
        <p class="form-note">Demo only: accounts are saved in this browser and are not secure. Do not use a real password.</p>
        <button type="submit" class="btn btn-primary btn-full">Create account</button>
      </form>
  </dialog>

  <div class="toast" id="message" role="status"></div>`;
