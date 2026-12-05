/* Zenex: Purchase History page (history.html). Owner: Im Sopheakmongkul */

showHeader("history");
showFooter();

/* TODO (Im Sopheakmongkul):

   1. const user = getCurrentUser();
      const list = document.getElementById("order-list");

   2. If nobody is logged in (if (!user) { ... }):
        list.innerHTML = `<div class="empty-box">
            <p>Log in to see your orders.</p>
            <button class="btn btn-primary" onclick="openLoginPopup()">Log in</button>
          </div>`;
      (After login the page reloads and shows the orders.)

   3. Otherwise: const orders = getOrders(user.email);   // newest first
        - if orders.length === 0: show "No orders yet" + a link to shop.html
        - else loop with for...of and build one <article class="order-card">
          per order: order.orderId, order.date, a list of
          item.title + " × " + item.qty, and formatPrice(order.total)
*/
