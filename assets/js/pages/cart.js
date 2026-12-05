/* Zenex: Cart & Checkout page (cart.html). Owner: Im Sopheakmongkul */

showHeader("cart");
showFooter();

/* TODO (Im Sopheakmongkul):

   1. Write showCart():
        const items = getCartItems();   // [ { product, qty, subtotal }, ... ]
        - if items.length === 0: put an .empty-box in #cart-items
          ("Your cart is empty" + a link to shop.html) and empty #cart-summary
        - otherwise loop with for...of and build one row per item:
            image, title, formatPrice(item.product.price),
            <button onclick="changeQty(${item.product.id}, ${item.qty - 1})">−</button>
            ${item.qty}
            <button onclick="changeQty(${item.product.id}, ${item.qty + 1})">+</button>
            <button onclick="removeItem(${item.product.id})">Remove</button>
            formatPrice(item.subtotal)
        - in #cart-summary show  "Total: " + formatPrice(getCartTotal())
          and  <button class="btn btn-primary" onclick="checkout()">Checkout</button>

   2. Write changeQty(id, qty) -> updateQty(id, qty); showCart();
      Write removeItem(id)      -> removeFromCart(id); showCart();
      (updateQty never goes below 1.)

   3. Write checkout():
        if (getCurrentUser()) { showCheckoutForm(); }
        else { openLoginPopup(showCheckoutForm); }
      (After login, the popup calls showCheckoutForm for you. The cart is kept.)

   4. Write showCheckoutForm():
        document.getElementById("checkout-section").style.display = "block";
        pre-fill the name and email from getCurrentUser()

   5. In cart.html the form has  onsubmit="submitCheckout(event)". Write it:
        event.preventDefault();
        read name, email, address (.value)
        check each one: name not empty, isValidEmail(email), address not empty
        -> show a message in #checkout-name-error / -email-error / -address-error
        if all OK:
          const order = placeOrder(name, email, address);
          hide the form, show #order-confirmation with order.orderId
          and a link to history.html, then call showCart()

   6. At the end of this file, call showCart() once.
*/
