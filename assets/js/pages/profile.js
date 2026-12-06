/* Zenex: My Profile page (profile.html). Owner: Im Sopheakmongkul
   Two tabs: "Personal info" (a form) and "Wishlist" (product cards).
   Open the wishlist tab directly with  profile.html?tab=wishlist  */

showHeader("profile");
showFooter();


/* --------------------------- SUMMARY CARD --------------------------- */

// Left card: first letter, name, email, and how many orders / saved items
function showProfileCard() {
  const user = getCurrentUser();
  const orderCount = getOrders(user.email).length;
  const wishCount = getWishlist().length;

  document.getElementById("profile-card").innerHTML = `
    <div class="profile-avatar">${escapeHTML(user.name.charAt(0).toUpperCase())}</div>
    <h2 class="profile-name">${escapeHTML(user.name)}</h2>
    <p class="profile-email">${escapeHTML(user.email)}</p>

    <div class="profile-stats">
      <a href="history.html">
        <strong>${orderCount}</strong>
        <span>Orders</span>
      </a>
      <a href="profile.html?tab=wishlist">
        <strong>${wishCount}</strong>
        <span>Wishlist</span>
      </a>
    </div>

    <button class="btn btn-outline btn-full" onclick="logoutUser()">Log out</button>`;

  document.getElementById("tab-wish-count").textContent = wishCount;
}


/* ------------------------------- TABS ------------------------------- */

// tabName is "info" or "wishlist"
function showTab(tabName) {
  const infoPanel = document.getElementById("info-panel");
  const wishPanel = document.getElementById("wishlist-panel");
  const infoTab = document.getElementById("tab-info");
  const wishTab = document.getElementById("tab-wishlist");

  if (tabName === "wishlist") {
    infoPanel.style.display = "none";
    wishPanel.style.display = "block";
    wishTab.classList.add("active");
    infoTab.classList.remove("active");
    wishTab.setAttribute("aria-pressed", "true");
    infoTab.setAttribute("aria-pressed", "false");
    showWishlist();
  } else {
    infoPanel.style.display = "block";
    wishPanel.style.display = "none";
    infoTab.classList.add("active");
    wishTab.classList.remove("active");
    infoTab.setAttribute("aria-pressed", "true");
    wishTab.setAttribute("aria-pressed", "false");
  }
}


/* ------------------------- TAB 1: PERSONAL INFO ------------------------- */

// Put the saved info into the form
// (phone and address are empty for accounts that never saved them)
function fillProfileForm() {
  const user = getCurrentUser();
  document.getElementById("profile-name").value = user.name;
  document.getElementById("profile-email").value = user.email;
  document.getElementById("profile-phone").value = user.phone || "";
  document.getElementById("profile-address").value = user.address || "";
}

function submitProfile(event) {
  event.preventDefault(); // stop the form from reloading the page

  const name = document.getElementById("profile-name").value;
  const phone = document.getElementById("profile-phone").value;
  const address = document.getElementById("profile-address").value;

  const ok = checkFields([
    ["profile-name", name.trim() !== "" ? "" : "Please enter your name."],
    ["profile-phone", isValidPhone(phone.trim()) ? "" : "Please enter a valid phone number, e.g. 012 345 678."]
  ]);
  if (!ok) {
    return;
  }

  const error = updateProfile(name, phone, address); // from store.js
  if (error !== "") {
    showMessage(error); // e.g. "Please log in again."
    return;
  }

  showHeader("profile"); // the name may have changed (avatar letter)
  showProfileCard();
  fillProfileForm();
  showMessage("Your profile has been saved.");
}


/* --------------------------- TAB 2: WISHLIST --------------------------- */

// Also called by handleWishlist() in layout.js when a heart is clicked here
function showWishlist() {
  const products = getWishlistProducts();
  const grid = document.getElementById("wish-grid");

  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-box wish-empty">
        <p>Your wishlist is empty. Tap the ♡ on any product to save it here.</p>
        <a href="shop.html" class="btn btn-primary">Browse products</a>
      </div>`;
  } else {
    let html = "";
    for (const product of products) {
      html += createProductCard(product); // from layout.js
    }
    grid.innerHTML = html;
  }

  showProfileCard(); // update the numbers
}


/* ------------------------------- START ------------------------------- */

if (getCurrentUser()) {
  document.getElementById("profile-area").style.display = "grid";
  showProfileCard();
  fillProfileForm();

  // profile.html?tab=wishlist opens the wishlist tab
  const startTab = new URLSearchParams(window.location.search).get("tab");
  showTab(startTab);
} else {
  document.getElementById("profile-login").style.display = "block";
}
