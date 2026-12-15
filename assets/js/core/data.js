/* ==========================================================================
   Zenex: product catalog (the one shared data file)
   Owner: Bou Kolheng
   --------------------------------------------------------------------------
   Product shape:
     { id, title, category, price, stock, image, alt, description }
   stock is how many are left. 0 = out of stock (the card shows "Notify me").
   category is one of: "electronics" | "fashion" | "home" | "accessories" | "work-shop"
   ("All" is a filter option on the shop page, not a category.)

   Images point to category placeholders for now. Put real photos in
   assets/images/products/ (square, about 800px, compressed), e.g.
   "assets/images/products/wireless-earbuds.jpg", and update the alt text.
   ========================================================================== */

/* heroImage = the photo in the 2 x 2 banner on the home page.
   Save photos in assets/images/hero/ (4:3, about 800 x 600), then write the path,
   e.g. heroImage: "assets/images/hero/electronics.jpg".
   Leave it "" to show the first product's picture instead. */
const CATEGORIES = [
  {
    id: "electronics",
    label: "Electronics",
    heroImage: "assets/images/hero/ivan-didenko-jxCGoUiBAiA-unsplash.jpg",
  },
  {
    id: "fashion",
    label: "Fashion",
    heroImage: "assets/images/hero/malvestida-u79wy47kvVs-unsplash.jpg",
  },
  {
    id: "home",
    label: "Home Essentials",
    heroImage: "assets/images/hero/svitlana-VFmDiQtkxlw-unsplash.jpg",
  },
  {
    id: "accessories",
    label: "Accessories",
    heroImage: "assets/images/hero/harper-sunday-uRuF9ABj0NY-unsplash.jpg",
  },
  { id: "work-shop", label: "Work Shop", heroImage: "#" },
];

const PRODUCTS = [
  /* ---------- Electronics ---------- */
  {
    id: 1,
    title: "Wireless Earbuds",
    category: "electronics",
    price: 39.99,
    stock: 1,
    image: "assets/images/placeholders/placeholder-electronics.svg",
    alt: "Pair of white wireless earbuds in an open charging case",
    description:
      "Bluetooth 5.3 earbuds with 24-hour battery life from the charging case and touch controls.",
  },
  {
    id: 2,
    title: "Portable Power Bank",
    category: "electronics",
    price: 24.5,
    stock: 10,
    image: "assets/images/products/PortablePowerBank.jpg",
    alt: "Slim black 10,000 mAh power bank with a USB-C cable",
    description:
      "10,000 mAh slim power bank with USB-C fast charging. Charges a phone about twice.",
  },
  {
    id: 3,
    title: "Smart Watch",
    category: "electronics",
    price: 59.0,
    stock: 0,
    image: "assets/images/placeholders/placeholder-electronics.svg",
    alt: "Black smart watch showing step count on its screen",
    description:
      "Tracks steps, heart rate and sleep, and shows phone notifications. Water resistant.",
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    category: "electronics",
    price: 32.0,
    stock: 10,
    image: "assets/images/placeholders/placeholder-electronics.svg",
    alt: "Small round blue Bluetooth speaker",
    description:
      "Compact speaker with rich bass, 12-hour playtime and a splash-proof body.",
  },
  {
    id: 17,
    title: "Wireless Mouse",
    category: "electronics",
    price: 17.99,
    stock: 10,
    image: "assets/images/products/OIP.jpg",
    alt: "Black wireless computer mouse",
    description:
      "Quiet-click wireless mouse with adjustable speed and a battery that lasts for months.",
  },

  /* ---------- Fashion ---------- */
  {
    id: 5,
    title: "Classic Cotton T-Shirt",
    category: "fashion",
    price: 12.99,
    stock: 10,
    image: "assets/images/placeholders/placeholder-fashion.svg",
    alt: "Folded plain white cotton t-shirt",
    description:
      "Soft 100% cotton t-shirt with a relaxed fit. Easy to pair with anything.",
  },
  {
    id: 6,
    title: "Denim Jacket",
    category: "fashion",
    price: 45.0,
    stock: 10,
    image: "assets/images/products/PortablePowerBank.jpg",
    alt: "Light blue denim jacket on a hanger",
    description:
      "Timeless light-wash denim jacket with button front and two chest pockets.",
  },
  {
    id: 7,
    title: "Everyday Sneakers",
    category: "fashion",
    price: 49.99,
    stock: 10,
    image: "assets/images/placeholders/placeholder-fashion.svg",
    alt: "Pair of white low-top sneakers",
    description:
      "Lightweight low-top sneakers with a cushioned sole for all-day comfort.",
  },
  {
    id: 8,
    title: "Hooded Sweatshirt",
    category: "fashion",
    price: 29.5,
    stock: 10,
    image: "assets/images/placeholders/placeholder-fashion.svg",
    alt: "Grey hooded sweatshirt with a front pocket",
    description:
      "Warm fleece-lined hoodie with a kangaroo pocket and adjustable hood.",
  },
  {
    id: 18,
    title: "Baseball Cap",
    category: "fashion",
    price: 11.5,
    stock: 10,
    image: "assets/images/placeholders/placeholder-fashion.svg",
    alt: "Plain navy baseball cap",
    description:
      "Cotton cap with a curved brim and an adjustable strap that fits most sizes.",
  },

  /* ---------- Home Essentials ---------- */
  {
    id: 9,
    title: "Ceramic Mug Set",
    category: "home",
    price: 18.0,
    stock: 10,
    image: "assets/images/placeholders/placeholder-home.svg",
    alt: "Set of four matte ceramic mugs in pastel colours",
    description:
      "Set of four 350 ml ceramic mugs. Microwave and dishwasher safe.",
  },
  {
    id: 10,
    title: "LED Desk Lamp",
    category: "home",
    price: 27.99,
    stock: 10,
    image: "assets/images/placeholders/placeholder-home.svg",
    alt: "White adjustable LED desk lamp",
    description:
      "Adjustable desk lamp with three colour temperatures and a USB charging port.",
  },
  {
    id: 11,
    title: "Cotton Bath Towel",
    category: "home",
    price: 14.5,
    stock: 10,
    image: "assets/images/placeholders/placeholder-home.svg",
    alt: "Rolled soft beige bath towel",
    description:
      "Large, absorbent and quick-drying cotton towel that stays soft wash after wash.",
  },
  {
    id: 12,
    title: "Storage Basket",
    category: "home",
    price: 16.0,
    stock: 10,
    image: "assets/images/placeholders/placeholder-home.svg",
    alt: "Woven storage basket with handles",
    description:
      "Foldable woven basket for clothes, toys or books. Keeps any room tidy.",
  },
  {
    id: 19,
    title: "Scented Candle",
    category: "home",
    price: 9.99,
    stock: 10,
    image: "assets/images/placeholders/placeholder-home.svg",
    alt: "Scented candle in a glass jar",
    description:
      "Soy wax candle with a light vanilla scent and about 40 hours of burn time.",
  },

  /* ---------- Accessories ---------- */
  {
    id: 13,
    title: "Canvas Backpack",
    category: "accessories",
    price: 34.99,
    stock: 10,
    image: "assets/images/placeholders/placeholder-accessories.svg",
    alt: "Olive green canvas backpack",
    description:
      "Durable canvas backpack with a padded 15-inch laptop sleeve and side pockets.",
  },
  {
    id: 14,
    title: "Polarized Sunglasses",
    category: "accessories",
    price: 22.0,
    stock: 10,
    image: "assets/images/placeholders/placeholder-accessories.svg",
    alt: "Black polarized sunglasses",
    description:
      "Lightweight frame with polarized UV400 lenses that cut glare outdoors.",
  },
  {
    id: 15,
    title: "Leather Wallet",
    category: "accessories",
    price: 19.99,
    stock: 10,
    image: "assets/images/placeholders/placeholder-accessories.svg",
    alt: "Brown bifold leather wallet",
    description:
      "Slim bifold wallet in genuine leather with six card slots and a cash pocket.",
  },
  {
    id: 16,
    title: "Stainless Water Bottle",
    category: "accessories",
    price: 15.5,
    stock: 10,
    image: "assets/images/placeholders/placeholder-accessories.svg",
    alt: "Matte black stainless steel water bottle",
    description:
      "Double-wall insulated bottle that keeps drinks cold for 24 hours or hot for 12.",
  },
  {
    id: 20,
    title: "Analog Wristwatch",
    category: "accessories",
    price: 29.0,
    stock: 10,
    image: "assets/images/placeholders/placeholder-accessories.svg",
    alt: "Wristwatch with a white dial and brown leather strap",
    description:
      "Simple analog watch with a leather strap, easy to read and splash resistant.",
  },

  /* ---------- Work Shop ---------- */
  {
    id: 21,
    title: "Cordless Drill",
    category: "work-shop",
    price: 49.99,
    stock: 10,
    image: "assets/images/placeholders/placeholder-work-shop.svg",
    alt: "Cordless power drill with a battery pack",
    description:
      "Rechargeable drill with two speeds and a set of common bits for home repairs.",
  },
  {
    id: 22,
    title: "Hand Tool Set",
    category: "work-shop",
    price: 28.5,
    stock: 10,
    image: "assets/images/placeholders/placeholder-work-shop.svg",
    alt: "Open case with a hammer, pliers and screwdrivers",
    description:
      "Everyday kit with a hammer, pliers, screwdrivers and a wrench in a carry case.",
  },
  {
    id: 23,
    title: "Tape Measure",
    category: "work-shop",
    price: 6.99,
    stock: 10,
    image: "assets/images/placeholders/placeholder-work-shop.svg",
    alt: "Yellow retractable tape measure",
    description: "5 metre tape measure with a locking button and a belt clip.",
  },
  {
    id: 24,
    title: "Safety Gloves",
    category: "work-shop",
    price: 8.5,
    stock: 10,
    image: "assets/images/placeholders/placeholder-work-shop.svg",
    alt: "Pair of grey work gloves with coated palms",
    description: "Breathable work gloves with a coated palm for a firm grip.",
  },
];

// Find a product by its id, e.g. getProductById(3) -> the Smart Watch object
// (returns undefined if there is no product with that id)
function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id);
}

// Get the name of a category, e.g. getCategoryLabel("home") -> "Home Essentials"
function getCategoryLabel(categoryId) {
  const category = CATEGORIES.find((category) => category.id === categoryId);
  return category.label;
}
