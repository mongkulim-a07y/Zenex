/* Zenex: My Profile page (profile.html). Owner: Im Sopheakmongkul
   A summary card and a form to edit your personal info. */

showHeader("profile");
showFooter();


/* --------------------------- SUMMARY CARD --------------------------- */

// Left card: first letter, name, email, and how many orders
function showProfileCard() {
  const user = getCurrentUser();
  const orderCount = getOrders(user.email).length;

  document.getElementById("profile-card").innerHTML = `
    <div class="profile-avatar">${escapeHTML(user.name.charAt(0).toUpperCase())}</div>
    <h2 class="profile-name">${escapeHTML(user.name)}</h2>
    <p class="profile-email">${escapeHTML(user.email)}</p>

    <div class="profile-stats">
      <a href="history.html">
        <strong>${orderCount}</strong>
        <span>Orders</span>
      </a>
    </div>

    <button class="btn btn-outline btn-full" onclick="logoutUser()">Log out</button>`;
}


/* ------------------------- PERSONAL INFO ------------------------- */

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


/* ------------------------------- START ------------------------------- */

if (getCurrentUser()) {
  document.getElementById("profile-area").style.display = "grid";
  showProfileCard();
  fillProfileForm();
} else {
  document.getElementById("profile-login").style.display = "block";
}
