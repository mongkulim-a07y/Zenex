/* Zenex: Home page (index.html). Owner: Kna Seva
   The pattern every page script follows:
     1. show the header and footer
     2. loop over the data (PRODUCTS / CATEGORIES from data.js)
     3. build HTML text and put it on the page with innerHTML */

showHeader("index");
showFooter();


/* Hero: 2 x 2 pictures, from the first 4 categories only */
let heroHTML = "";
for (const category of CATEGORIES.slice(0, 4)) {
  // use the category's own hero photo; if there is none, the first product's picture
  let picture = category.heroImage;
  if (picture === "") {
    picture = PRODUCTS.find((p) => p.category === category.id).image;
  }
  heroHTML += `<img src="${picture}" alt="">`;
}
document.getElementById("hero-images").innerHTML = heroHTML;


/* New products: the last product of each category */
let newHTML = "";
for (const category of CATEGORIES) {
  const productsInCategory = PRODUCTS.filter((p) => p.category === category.id);
  const newest = productsInCategory[productsInCategory.length - 1];
  if (newest) {   // a category with no products yet is skipped
    newHTML += createProductCard(newest);
  }
}
document.getElementById("new-grid").innerHTML = newHTML;


/* Category blocks: a dark tile + the 4 products of that category */
let blocksHTML = "";
for (const category of CATEGORIES) {
  let cards = "";
  for (const product of PRODUCTS) {
    if (product.category === category.id) {
      cards += createProductCard(product);
    }
  }

  blocksHTML += `
    <section class="category-block">
      <div class="category-tile tile-${category.id}">
        <h2>${category.label}</h2>
        <a href="shop.html?cat=${category.id}">See all products</a>
      </div>
      ${cards}
    </section>`;
}
document.getElementById("category-blocks").innerHTML = blocksHTML;
