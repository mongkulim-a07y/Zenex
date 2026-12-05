/* ==========================================================================
   Zenex: layout.js (shared by every page)
   Owner: Im Sopheakmongkul
   --------------------------------------------------------------------------
   Every page script starts with:
       showHeader("shop");   // the name of the current page
       showFooter();

   Functions you can use on any page:
     formatPrice(12.5)            -> "$12.50"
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


/* ----------------------------- HEADER ----------------------------- */

// The page we are on (remembered so the header can be redrawn after login)
let currentPage = "";

// activePage: "index", "shop", "product", "cart", "history",
//             or a category id like "electronics" (on the shop page)
function showHeader(activePage) {
  currentPage = activePage;
  const user = getCurrentUser();

  // Menu links: Home (mobile only), the 4 categories, Orders
  let links = `<li class="mobile-only"><a href="index.html" class="nav-link">Home</a></li>`;
  for (const category of CATEGORIES) {
    let activeClass = "";
    if (category.id === activePage) {
      activeClass = " active";
    }
    links += `<li><a href="shop.html?cat=${category.id}" class="nav-link${activeClass}">${category.label}</a></li>`;
  }
  let ordersClass = "";
  if (activePage === "history") {
    ordersClass = " active";
  }
  links += `<li><a href="history.html" class="nav-link${ordersClass}">Orders</a></li>`;

  // "All Products" pill is filled blue on the shop page
  let pillClass = "btn btn-outline btn-pill";
  if (activePage === "shop") {
    pillClass = "btn btn-primary btn-pill";
  }

  // Account: guest -> person icon, logged in -> first letter + small menu
  let account = "";
  if (user) {
    const letter = user.name.charAt(0).toUpperCase();
    account = `
      <button class="avatar avatar-user" onclick="toggleAccountMenu()" aria-label="Account menu">${letter}</button>
      <div class="account-menu" id="account-menu">
        <p class="account-name">${user.name}</p>
        <p class="account-email">${user.email}</p>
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

  document.getElementById("site-header").innerHTML = `
    <div class="topbar">
      <div class="container topbar-inner">
        <div class="topbar-side">
          <p><span class="grey">Open online:</span> <strong>24 hours, 7 days</strong> ▾</p>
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
        <a href="shop.html" class="${pillClass}">All Products</a>
      </nav>

      <div class="header-icons">
        <a href="shop.html" class="icon-btn"><img src="assets/images/icons/search.svg" alt="Search"></a>
        <a href="profile.html?tab=wishlist" class="icon-btn">
          <img src="assets/images/icons/heart.svg" alt="Wishlist">
          <span class="cart-count" id="wish-count">0</span>
        </a>
        <a href="cart.html" class="icon-btn">
          <img src="assets/images/icons/cart.svg" alt="Cart">
          <span class="cart-count" id="cart-count">0</span>
        </a>
        <div class="account">${account}</div>
        <button class="menu-btn" onclick="toggleMenu()" aria-label="Menu">☰</button>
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
  }
}

// Show the number of products on the heart (wishlist) icon
function updateWishCount() {
  const countElement = document.getElementById("wish-count");
  if (countElement) {
    countElement.textContent = getWishlist().length;
  }
}

// Mobile: open / close the menu
// (classList.toggle adds the class "open" if it is missing, or removes it)
function toggleMenu() {
  document.getElementById("nav").classList.toggle("open");
}

// Logged in: open / close the small account menu under the avatar
function toggleAccountMenu() {
  const menu = document.getElementById("account-menu");
  if (menu.style.display === "block") {
    menu.style.display = "none";
  } else {
    menu.style.display = "block";
  }
}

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
        <label for="newsletter-email" class="hidden-label">Email address</label>
        <input type="email" id="newsletter-email" placeholder="Your email">
        <button type="submit" class="btn btn-primary">Subscribe</button>
        <p class="form-error" id="newsletter-error"></p>
      </form>
    </div>

    <div class="container footer-columns">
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

    <div class="container footer-bottom">
      <p>&copy; 2026 Zenex. Student project.</p>
      <p>Demo store: no real payments, and accounts are saved only in this browser.</p>
    </div>`;
}

// Newsletter (demo): check the email, then say thank you. Nothing is sent.
function submitNewsletter(event) {
  event.preventDefault(); // stop the form from reloading the page

  const input = document.getElementById("newsletter-email");
  const error = document.getElementById("newsletter-error");

  if (!isValidEmail(input.value)) {
    error.textContent = "Please enter a valid email address.";
    return;
  }
  error.textContent = "";
  input.value = "";
  showMessage("Thanks for subscribing! (Demo only: no emails are sent.)");
}


/* -------------------------- PRODUCT CARD -------------------------- */

// Returns the HTML text of one product card.
// Use it like: grid.innerHTML += createProductCard(product);
function createProductCard(product) {
  // Filled red heart if the product is already in the wishlist
  let heart = "♡";
  let heartClass = "wish-btn";
  if (isInWishlist(product.id)) {
    heart = "♥";
    heartClass = "wish-btn saved";
  }

  return `
    <article class="card">
      <button class="${heartClass}" onclick="handleWishlist(${product.id}, this)" aria-label="Save ${product.title} to wishlist">${heart}</button>
      <a href="product.html?id=${product.id}" class="card-link">
        <p class="card-category">${getCategoryLabel(product.category)}</p>
        <img src="${product.image}" alt="${product.alt}" class="card-img">
        <h3 class="card-title">${product.title}</h3>
      </a>
      <p class="card-price">${formatPrice(product.price)}</p>
      <button class="btn btn-outline btn-full" onclick="handleAddToCart(${product.id})">Add to Cart</button>
    </article>`;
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

  if (added) {
    button.textContent = "♥";
    button.classList.add("saved");
    showMessage(product.title + " saved to your wishlist.");
  } else {
    button.textContent = "♡";
    button.classList.remove("saved");
    showMessage(product.title + " removed from your wishlist.");
  }

  // On the profile page, redraw the wishlist so the removed card disappears
  if (currentPage === "profile") {
    showWishlist(); // from pages/profile.js
  }
}


/* ----------------------- MESSAGE (TOAST) ----------------------- */

// Shows a small black message at the bottom for 2.5 seconds
function showMessage(text) {
  const box = document.getElementById("message");
  box.textContent = text;
  box.style.display = "block";

  setTimeout(function () {
    box.style.display = "none";
  }, 2500);
}


/* ---------------------- LOGIN / SIGN-UP POPUP ---------------------- */

// What to do after a successful login (for example: show the checkout form).
// If it stays null, the page simply reloads.
let afterLoginAction = null;

function openLoginPopup(afterLogin) {
  afterLoginAction = afterLogin || null;
  showLoginForm();
  document.getElementById("login-popup").style.display = "flex";
  document.getElementById("login-email").focus();
}

function closeLoginPopup() {
  document.getElementById("login-popup").style.display = "none";
}

// Switch between the "Log in" and "Sign up" tabs
function showLoginForm() {
  document.getElementById("login-form").style.display = "block";
  document.getElementById("signup-form").style.display = "none";
  document.getElementById("tab-login").classList.add("active");
  document.getElementById("tab-signup").classList.remove("active");
}

function showSignupForm() {
  document.getElementById("login-form").style.display = "none";
  document.getElementById("signup-form").style.display = "block";
  document.getElementById("tab-signup").classList.add("active");
  document.getElementById("tab-login").classList.remove("active");
}

function submitLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const error = login(email, password); // from store.js
  if (error !== "") {
    document.getElementById("login-error").textContent = error;
    return;
  }
  loginSuccess();
}

function submitSignup(event) {
  event.preventDefault();
  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  const error = signUp(name, email, password); // from store.js
  if (error !== "") {
    document.getElementById("signup-error").textContent = error;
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
  <div class="popup" id="login-popup">
    <div class="popup-box">
      <button class="popup-close" onclick="closeLoginPopup()" aria-label="Close">&times;</button>

      <div class="popup-tabs">
        <button class="tab active" id="tab-login" onclick="showLoginForm()">Log in</button>
        <button class="tab" id="tab-signup" onclick="showSignupForm()">Sign up</button>
      </div>
      <p class="popup-intro">Log in or create an account. Your cart will be kept.</p>

      <form id="login-form" class="fade-in" onsubmit="submitLogin(event)" novalidate>
        <div class="form-group">
          <label for="login-email">Email</label>
          <input type="email" id="login-email">
        </div>
        <div class="form-group">
          <label for="login-password">Password</label>
          <input type="password" id="login-password">
        </div>
        <p class="form-error" id="login-error"></p>
        <button type="submit" class="btn btn-primary btn-full">Log in</button>
      </form>

      <form id="signup-form" class="fade-in" onsubmit="submitSignup(event)" novalidate>
        <div class="form-group">
          <label for="signup-name">Full name</label>
          <input type="text" id="signup-name">
        </div>
        <div class="form-group">
          <label for="signup-email">Email</label>
          <input type="email" id="signup-email">
        </div>
        <div class="form-group">
          <label for="signup-password">Password (at least 6 characters)</label>
          <input type="password" id="signup-password">
        </div>
        <p class="form-note">Demo only: accounts are saved in this browser and are not secure. Do not use a real password.</p>
        <p class="form-error" id="signup-error"></p>
        <button type="submit" class="btn btn-primary btn-full">Create account</button>
      </form>
    </div>
  </div>

  <div class="toast" id="message"></div>`;
