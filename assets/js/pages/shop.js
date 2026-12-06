/* Zenex: Shop page (shop.html). Owner: Bou Kolheng */

// Read the category from the address, e.g. shop.html?cat=fashion -> "fashion"
// (if there is no ?cat= it is null, which means "All")
const shopParams = new URLSearchParams(window.location.search);
const startCategory = shopParams.get("cat");

// An unknown category in the address also means "All"
let selectedCategory = "all";
if (CATEGORIES.find((category) => category.id === startCategory)) {
  selectedCategory = startCategory;
}
let searchText = "";

showHeader(selectedCategory === "all" ? "shop" : selectedCategory);
showFooter();


// Show the products that match the category and the search text
function showProducts() {
  let html = "";
  let count = 0;

  for (const product of PRODUCTS) {
    const rightCategory = selectedCategory === "all" || product.category === selectedCategory;
    if (rightCategory && product.title.toLowerCase().includes(searchText)) {
      html += createProductCard(product);
      count = count + 1;
    }
  }

  if (count === 0) {
    html = `
      <div class="empty-box shop-empty">
        <p>No products found.</p>
        <button class="btn btn-primary" onclick="clearFilters()">Show all products</button>
      </div>`;
  }
  document.getElementById("product-grid").innerHTML = html;

  const word = count === 1 ? "product" : "products";
  document.getElementById("results-status").textContent = `Showing ${count} ${word}`;
}

// Highlight the chip of the chosen category
function markChip() {
  for (const chip of document.querySelectorAll(".chip")) {
    const isChosen = chip.id === "chip-" + selectedCategory;
    chip.classList.toggle("active", isChosen);
    chip.setAttribute("aria-pressed", isChosen);
  }
}

function chooseCategory(category) {
  selectedCategory = category;

  // Keep the address and the menu in step, so the page can be shared or reloaded
  if (category === "all") {
    history.replaceState(null, "", "shop.html");
    showHeader("shop");
  } else {
    history.replaceState(null, "", "shop.html?cat=" + category);
    showHeader(category);
  }

  markChip();
  showProducts();
}

// Runs every time the user types in the search box
function searchProducts() {
  searchText = document.getElementById("search").value.trim().toLowerCase();
  showProducts();
}

// "Show all products" button in the empty message
function clearFilters() {
  document.getElementById("search").value = "";
  searchText = "";
  chooseCategory("all");
  document.getElementById("search").focus();
}


markChip();
showProducts();

// The search icon in the header opens shop.html?focus=search
if (shopParams.get("focus") === "search") {
  document.getElementById("search").focus();
}
