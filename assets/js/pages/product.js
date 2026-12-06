/* Zenex: Product details page (product.html). Owner: Bou Kolheng */

showHeader("product");
showFooter();

// Read the product id from the address, e.g. product.html?id=3 -> 3
const productId = Number(new URLSearchParams(window.location.search).get("id"));
const product = getProductById(productId); // from data.js (undefined if not found)


function showProduct() {
  const detail = document.getElementById("product-detail");

  if (!product) {
    detail.innerHTML = `
      <div class="empty-box product-missing">
        <h1>Product not found</h1>
        <p>This product may have been removed.</p>
        <a href="shop.html" class="btn btn-primary">Browse products</a>
      </div>`;
    document.title = "Product not found | Zenex";
    return;
  }

  document.title = product.title + " | Zenex";

  detail.innerHTML = `
    <img src="${product.image}" alt="${product.alt}" class="product-photo">

    <div>
      <p class="product-category">${getCategoryLabel(product.category)}</p>
      <h1>${product.title}</h1>
      <p class="product-price">${formatPrice(product.price)}</p>
      <p class="product-text">${product.description}</p>

      <form onsubmit="addThisProduct(event)" novalidate>
        <div class="form-group qty-group">
          <label for="qty">Quantity</label>
          <input type="number" id="qty" value="1" min="1" max="99" inputmode="numeric">
          <p class="form-error" id="qty-error"></p>
        </div>

        <div class="buy-row">
          <button type="submit" class="btn btn-primary">Add to Cart</button>
          ${createWishButton(product, "wish-btn-large")}
        </div>
      </form>
    </div>`;
}

function addThisProduct(event) {
  event.preventDefault();
  const qty = Number(document.getElementById("qty").value);

  let message = "";
  if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
    message = "Please enter a whole number from 1 to 99.";
  }
  if (!checkFields([["qty", message]])) {
    return;
  }

  addToCart(product.id, qty); // from store.js
  showMessage(`${qty} × ${product.title} added to cart.`);
}


showProduct();
