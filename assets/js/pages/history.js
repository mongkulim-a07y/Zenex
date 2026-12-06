/* Zenex: Purchase History page (history.html). Owner: Im Sopheakmongkul */

showHeader("history");
showFooter();

function showHistory() {
  const user = getCurrentUser();
  const list = document.getElementById("order-list");

  // Not logged in: ask the user to log in (the page reloads after login)
  if (!user) {
    list.innerHTML = `
      <div class="empty-box">
        <p>Log in to see your orders.</p>
        <button class="btn btn-primary" onclick="openLoginPopup()">Log in</button>
      </div>`;
    return;
  }

  const orders = getOrders(user.email); // newest first

  // Logged in, but no orders yet
  if (orders.length === 0) {
    list.innerHTML = `
      <div class="empty-box">
        <p>No orders yet.</p>
        <a href="shop.html" class="btn btn-primary">Start shopping</a>
      </div>`;
    return;
  }

  // One card per order
  const word = orders.length === 1 ? "order" : "orders";
  let html = `<p class="history-count">${orders.length} ${word} for ${escapeHTML(user.email)}</p>`;

  for (const order of orders) {
    let itemRows = "";
    for (const item of order.items) {
      itemRows += `
        <li>
          <span>${item.title} × ${item.qty}</span>
          <span>${formatPrice(item.price * item.qty)}</span>
        </li>`;
    }

    html += `
      <article class="order-card">
        <div class="order-head">
          <div>
            <h2 class="order-id">${order.orderId}</h2>
            <p class="order-date">${formatDate(order)}</p>
          </div>
          <p class="order-total">${formatPrice(order.total)}</p>
        </div>
        <ul class="order-items">${itemRows}</ul>
        <p class="order-address">Deliver to: ${escapeHTML(order.name)}, ${escapeHTML(order.address)}</p>
      </article>`;
  }

  list.innerHTML = html;
}

showHistory();
