# Zenex: New Things to Learn

Most of Zenex uses only what we learned in class (W1–W7): HTML, CSS, Flexbox, Grid, Forms, `@media`, and JS variables, `if`, loops, functions, arrays and objects.

This page explains the **few new things** the project needs. Each one is short. Read it once and try the examples in the browser console (F12 → Console).

---

## 1. Finding an element: `document.getElementById`
JavaScript can find an HTML element by its `id`.

```html
<p id="greeting">Hello</p>
```
```js
const box = document.getElementById("greeting");
```

## 2. Changing what is on the page
| Code | What it does |
|---|---|
| `box.textContent = "Hi!"` | Replace the text |
| `box.innerHTML = "<b>Hi!</b>"` | Replace the content with HTML |
| `box.style.display = "none"` | Hide the element |
| `box.style.display = "block"` | Show it again |
| `box.classList.add("active")` | Add a CSS class |
| `box.classList.remove("active")` | Remove a CSS class |
| `box.classList.toggle("open")` | Add it if missing, remove it if present |
| `input.value` | Read what the user typed in an `<input>` |

**Building HTML with a loop and a template string (W6 `${}`):**
```js
let html = "";
for (const product of PRODUCTS) {
  html += `<h3>${product.title}</h3>`;
}
document.getElementById("product-grid").innerHTML = html;
```
This is how `home.js` shows the products.

## 3. Reacting to clicks and typing: events
We put the function name in the HTML:
```html
<button onclick="sayHello()">Click me</button>
<input id="search" oninput="searchProducts()">
<form onsubmit="submitLogin(event)">...</form>
```
```js
function sayHello() {
  alert("Hello!");
}
```
- `onclick` runs when the element is clicked
- `oninput` runs **every time the user types a letter** (used for live search)
- `onsubmit` runs when a form is sent

**Forms:** inside the submit function, always start with
```js
event.preventDefault(); // stop the browser from reloading the page
```

## 4. Saving data in the browser: `localStorage`
`localStorage` keeps data even after you close the browser. It can only save **text**, so we turn arrays and objects into text with `JSON` (you used `JSON` in the W7 lab):

```js
const cart = [{ id: 1, qty: 2 }];

// Save: array -> text
localStorage.setItem("zenex_cart", JSON.stringify(cart));

// Load: text -> array
const saved = JSON.parse(localStorage.getItem("zenex_cart"));

// Delete
localStorage.removeItem("zenex_cart");
```
If nothing is saved yet, `getItem` returns `null`. That is why `getCart()` in `store.js` checks for `null` first.

See it: F12 → **Application** → **Local Storage**.

## 5. Reading `?id=3` from the address
The product page address looks like `product.html?id=3`. This line reads the `3`:
```js
const id = new URLSearchParams(window.location.search).get("id"); // "3" (text)
const productId = Number(id);                                       // 3 (number)
```

## 6. Running code later: `setTimeout`
```js
setTimeout(function () {
  console.log("2.5 seconds later");
}, 2500); // time in milliseconds
```
Used to hide the small message (toast) after 2.5 seconds.

## 7. Passing a function to another function
```js
openLoginPopup(showCheckoutForm);   // no () after the name!
```
We give `openLoginPopup` the **function itself**. After the user logs in, the popup calls `showCheckoutForm()` for us. (Without `()`, the function is passed, not run.)

## 8. Reloading the page
```js
location.reload();
```
Used after login or logout, so the page shows the new state.

---

## 9. The login popup: `<dialog>`
```js
dialog.showModal(); // open on top of the page
dialog.close();     // close
```
The browser does the rest: Escape closes it and the Tab key stays inside.

## 10. Helping screen readers: `aria-` attributes
| Attribute | Meaning |
|---|---|
| `aria-label="Close"` | A name for a button that only has a symbol |
| `aria-pressed="true"` | This on/off button is on |
| `aria-expanded="true"` | The menu this button controls is open |
| `aria-current="page"` | This link is the page you are on |
| `aria-invalid="true"` | What the user typed in this field is wrong |
| `aria-describedby="id"` | The text with this `id` is a hint for the field |
| `role="status"` | Read new text in this box out loud |

---

## CSS: a few new things
| CSS | Meaning |
|---|---|
| `:root { --accent: #a16207; }` then `color: var(--accent);` | **CSS variables:** set a colour once, use it everywhere |
| `position: sticky; top: 0;` | The header stays at the top when you scroll |
| `position: fixed;` | Stays in the same place on the screen (popup, message) |
| `grid-area: 1 / 1;` on two items | Both use the same cell, one on top of the other (cart number on the icon) |
| `justify-self: end;` + `align-self: start;` | Push a grid item into the top-right corner of its cell (heart on a product picture) |
| `object-fit: contain;` | Show the whole picture inside its box |
| `linear-gradient(135deg, #000, #0b1f4d)` | A background that fades from one colour to another |
| `grid-column: 1 / 3;` | An item that spans from grid line 1 to 3 (2 columns) |
| `transform: translateX(-50%);` | Move an element back by half its width (used to center the message) |

---

## Where things are
| I want to… | Look in |
|---|---|
| change products, prices, pictures | `assets/js/core/data.js` |
| understand the cart, login, orders | `assets/js/core/store.js` |
| change the header, footer, popup, product card | `assets/js/core/layout.js` |
| change colours or the font | `assets/css/base.css` (`:root`) |
| style my own page | `assets/css/pages/<my page>.css` |
