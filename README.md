# Zenex: Multi-Category Online Retail Web App

Fundamental Web Design, DS-G3, Team 3. Built with HTML, CSS and vanilla JavaScript only. There is no backend: the cart, accounts and orders are saved in `localStorage`.

## Run it
Open `index.html` in a browser by double-clicking it, or use the VS Code **Live Server** extension.
The scripts are plain `<script src>` tags, not modules, so the site also works from `file://`.

## Folder structure
```
Zenex/
├── index.html  shop.html  product.html  cart.html  history.html   ← the 5 main pages
├── profile.html                                                   ← personal info + wishlist tabs
├── assets/
│   ├── css/
│   │   ├── base.css            colours, fonts, reset, layout helpers
│   │   ├── components.css      header, buttons, product card, forms, footer, modal
│   │   └── pages/              one file per page (home, shop, product, cart, history)
│   ├── js/
│   │   ├── core/               shared on every page: data.js, store.js, layout.js
│   │   └── pages/              one file per page (home, shop, product, cart, history)
│   ├── fonts/                  Poppins font files (400, 500, 600, 700)
│   └── images/
│       ├── icons/              logo, search, cart, user, social, feature icons
│       ├── products/           real product photos go here
│       └── placeholders/       temporary category images
├── docs/
│   ├── LEARN.md                short guide to DOM, events, localStorage
│   ├── Zenex_Project_Proposal_DSG3_Team3.pdf
│   └── design/                 Figma template screenshots
└── README.md
```
**Rule of thumb:** a change for one page goes in that page's own files (`assets/css/pages/…`, `assets/js/pages/…`). Change `core/`, `base.css` or `components.css` only after telling the team, because every page uses them.

## Who owns what
| Member | Files |
|---|---|
| Im Sopheakmongkul | `js/core/store.js`, `js/core/layout.js`, `cart.html` + `pages/cart.js` + `pages/cart.css`, `history.html` + `pages/history.js` + `pages/history.css`, `profile.html` + `pages/profile.js` + `pages/profile.css` (wishlist + personal info) |
| Kna Seva | `css/base.css`, `css/components.css`, `index.html` + `pages/home.js` + `pages/home.css`, responsive + accessibility pass |
| Bou Kolheng | `js/core/data.js` + `images/products/`, `shop.html` + `pages/shop.js` + `pages/shop.css`, `product.html` + `pages/product.js` + `pages/product.css` |

## Shared rules (do not change without telling the team)
**Every page loads, in this order:**
```html
<link rel="stylesheet" href="assets/css/base.css">
<link rel="stylesheet" href="assets/css/components.css">
<link rel="stylesheet" href="assets/css/pages/PAGE.css">
...
<script src="assets/js/core/data.js"></script>
<script src="assets/js/core/store.js"></script>
<script src="assets/js/core/layout.js"></script>
<script src="assets/js/pages/PAGE.js"></script>
```
All scripts share the same variables, so two files must not create the same name. In a page script, use names specific to that page (e.g. `shopSearchText`, not `PRODUCTS`).

**Page skeleton:** every page has `<header class="header" id="site-header">`, `<main>`, `<footer class="footer" id="site-footer">` and `<div id="popup-area">`. The page script starts with `showHeader("pagename"); showFooter();`, so do not write the header or footer by hand.

**New to DOM, events or localStorage?** Read [docs/LEARN.md](docs/LEARN.md) first.

**Data (`data.js`):** `PRODUCTS`, `CATEGORIES`, `getProductById(id)`, `getCategoryLabel(id)`.

**Storage (`store.js`):**
- Cart: `getCart()`, `addToCart(id, qty)`, `updateQty(id, qty)`, `removeFromCart(id)`, `clearCart()`, `getCartCount()`, `getCartItems()` → `[{ product, qty, subtotal }]`, `getCartTotal()`
- Wishlist: `getWishlist()` (array of ids), `isInWishlist(id)`, `toggleWishlist(id)` (returns `true` if added), `getWishlistProducts()`
- Accounts: `signUp(name, email, password)` and `login(email, password)` return an error message, or `""` if OK. Also `logout()`, `getCurrentUser()` (the user object `{ name, email, phone, address }`, or `null`), `updateProfile(name, phone, address)` (error message or `""`).
- Orders: `placeOrder(name, email, address)` saves the order, empties the cart and returns the order. `getOrders(email)` returns that user's orders, newest first.
- `isValidEmail(email)`, `isValidPhone(phone)`

**Layout (`layout.js`):** `showHeader(page)`, `showFooter()`, `createProductCard(product)` (HTML text, includes the ♡ wishlist button), `handleAddToCart(id)`, `handleWishlist(id, button)`, `createWishButton(product)`, `formatPrice(price)`, `formatDate(order)`, `escapeHTML(text)` (use it on anything the user typed), `setFieldError(inputId, message)`, `checkFields([[inputId, message], ...])`, `showMessage(text)`, `openLoginPopup(afterLogin)`, `updateCartCount()`.

**CSS classes:** `.container`, `.page`, `.page-title`, `.section`, `.section-head`, `.btn` + `.btn-primary` / `.btn-outline` / `.btn-white` / `.btn-full`, `.chip` (+ `.active`), `.product-grid`, `.card`, `.form-group`, `.form-error`, `.form-help`, `.hidden-label`, `.empty-box`.

**Forms:** give every input a `<p class="form-error" id="INPUTID-error">` and check it with `checkFields()`.
Put page-specific styles in that page's file in `assets/css/pages/`.

**Design:** based on the *eCommerce Template – Tech Store* (Figma Community, screenshots in `docs/design/`). Font: Poppins, saved in `assets/fonts/` and loaded by `@font-face` in `base.css` (works offline, no Google Fonts link needed in the HTML). Our colours are a minimal theme of our own: near-black `#1C1917`, stone greys and one gold accent `#A16207` (see `:root` in `base.css`), with a dark top bar and a light footer. The header switches to the ☰ menu below 1024 px.

## localStorage keys
`zenex_cart`, `zenex_wishlist`, `zenex_users`, `zenex_session`, `zenex_orders`. To reset everything, open DevTools → Application → Local Storage and clear them.
