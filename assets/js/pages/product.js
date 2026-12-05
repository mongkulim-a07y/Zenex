/* Zenex: Product details page (product.html). Owner: Bou Kolheng */

showHeader("product");
showFooter();

// Read the product id from the address, e.g. product.html?id=3 -> 3
const productId = Number(new URLSearchParams(window.location.search).get("id"));
const product = getProductById(productId); // from data.js (undefined if not found)

/* TODO (Bou Kolheng):

   1. Get the box:  const detail = document.getElementById("product-detail");

   2. If there is no product (if (!product) { ... }):
        detail.innerHTML = `<p class="empty-box">Product not found.
                            <a href="shop.html">Back to shop</a></p>`;

   3. Otherwise, build the HTML with a template string:
        image (src = product.image, alt = product.alt), category name
        (getCategoryLabel(product.category)), title in an <h1>,
        formatPrice(product.price), product.description,
        a quantity input:
          <label for="qty">Quantity</label>
          <input type="number" id="qty" value="1" min="1" max="99">
          <p class="form-error" id="qty-error"></p>
        and a button:
          <button class="btn btn-primary" onclick="addThisProduct()">Add to Cart</button>
      Also change the tab title:  document.title = product.title + " | Zenex";

   3b. Heart (wishlist) button next to "Add to Cart" (added by Im Sopheakmongkul).
       Before building the HTML, choose the heart:
          let heart = "♡";
          let heartClass = "wish-btn wish-btn-large";
          if (isInWishlist(product.id)) {
            heart = "♥";
            heartClass = "wish-btn wish-btn-large saved";
          }
       Then put the two buttons in one row:
          <div class="buy-row">
            <button class="btn btn-primary" onclick="addThisProduct()">Add to Cart</button>
            <button class="${heartClass}" onclick="handleWishlist(${product.id}, this)"
                    aria-label="Save to wishlist">${heart}</button>
          </div>
       handleWishlist (layout.js) does the rest: it saves, changes ♡/♥ and
       updates the heart number in the header. In product.css add:
          .buy-row { display: flex; gap: 12px; align-items: center; }

   4. Write addThisProduct():
        const qty = Number(document.getElementById("qty").value);
        if qty is less than 1 or more than 99 -> show an error in #qty-error
        else -> addToCart(product.id, qty); and showMessage("Added to cart!");
      (The number on the cart icon updates by itself.)
*/
