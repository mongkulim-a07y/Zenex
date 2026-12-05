/* Zenex: Shop page (shop.html). Owner: Bou Kolheng */

// Read the category from the address, e.g. shop.html?cat=fashion -> "fashion"
// (if there is no ?cat= it is null, which means "All")
const startCategory = new URLSearchParams(window.location.search).get("cat");

if (startCategory) {
  showHeader(startCategory);
} else {
  showHeader("shop");
}
showFooter();

/* TODO (Bou Kolheng):

   1. Make two variables to remember the filters:
        let selectedCategory = startCategory || "all";
        let searchText = "";

   2. Write a function showProducts():
        - get the grid:   const grid = document.getElementById("product-grid");
        - loop over PRODUCTS with for...of
        - keep a product only if:
            (selectedCategory === "all" || product.category === selectedCategory)
            AND product.title.toLowerCase().includes(searchText)
        - add each kept product:  html += createProductCard(product);
        - put the html in the grid:  grid.innerHTML = html;
        - if no product was kept, show:  <p class="empty-box">No products found.</p>
        - show how many were found in #results-status, e.g. "Showing 4 products"

   3. Filter buttons: in shop.html, give each button an onclick:
        <button class="chip active" onclick="chooseCategory('all')">All</button>
        <button class="chip" onclick="chooseCategory('electronics')">Electronics</button> ...
      Write chooseCategory(category): set selectedCategory, move the "active"
      class to the clicked button, and call showProducts().

   4. Live search: in shop.html, give the search box  oninput="searchProducts()"
      Write searchProducts(): read document.getElementById("search").value,
      save it in searchText (in lower case), and call showProducts().

   5. At the end of this file, call showProducts() once so products appear.
*/
