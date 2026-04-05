/* =========================
   PRODUCT PAGE LOGIC
========================= */

// MAIN PRODUCT STATE
let currentProduct = {
  name: "Wireless Noise Cancelling Headphones",
  price: 2999,
  image: "assets/images/img1.jpg"

};

let quantity = 1;

// ELEMENTS
const qtyEl = document.getElementById("qty");
const totalEl = document.getElementById("totalPrice");
const cartCountEl = document.getElementById("cartCount");
const titleEl = document.querySelector(".details-section h1");
const mainImageEl = document.getElementById("mainImage");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();
updateUI();

/* =========================
   QUANTITY CONTROLS
========================= */
document.getElementById("increase").onclick = () => {
  quantity++;
  updateUI();
};

document.getElementById("decrease").onclick = () => {
  if (quantity > 1) {
    quantity--;
    updateUI();
  }
};

function updateUI() {
  qtyEl.textContent = quantity;
  totalEl.textContent = currentProduct.price * quantity;
}

/* =========================
   ADD TO CART
========================= */
document.getElementById("addToCart").onclick = () => {
  const existing = cart.find(
    item => item.product === currentProduct.name
  );

  if (existing) {
    existing.quantity += quantity;
    existing.total = existing.quantity * existing.price;
  } else {
    cart.push({
      product: currentProduct.name,
      price: currentProduct.price,
      quantity: quantity,
      total: currentProduct.price * quantity
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  const btn = document.getElementById("addToCart");
  btn.textContent = "Added";
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = "Add to Cart";
    btn.disabled = false;
  }, 1500);
};

/* =========================
   CART COUNT
========================= */
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = count;
}

/* =========================
   IMAGE GALLERY
========================= */
document.querySelectorAll(".thumb").forEach(thumb => {
  thumb.addEventListener("click", () => {
    document.querySelector(".thumb.active").classList.remove("active");
    thumb.classList.add("active");
    mainImageEl.src = thumb.src;
    currentProduct.image = thumb.src;
  });
});

/* =========================
   RELATED PRODUCTS → MAIN PRODUCT
========================= */
document.querySelectorAll(".product-card").forEach(card => {
  card.addEventListener("click", e => {
    // prevent add-to-cart button conflict
    if (e.target.classList.contains("add-cart-btn")) return;

    currentProduct.name = card.dataset.name;
    currentProduct.price = parseInt(card.dataset.price);
    currentProduct.image = card.querySelector("img").src;
    

    // UPDATE UI
    titleEl.textContent = currentProduct.name;
    mainImageEl.src = currentProduct.image;
    

    quantity = 1;
    updateUI();
  });

  // ADD RELATED PRODUCT DIRECTLY TO CART
  const btn = card.querySelector(".add-cart-btn");
  btn.addEventListener("click", e => {
    e.stopPropagation();

    const name = card.dataset.name;
    const price = parseInt(card.dataset.price);

    const existing = cart.find(item => item.product === name);

    if (existing) {
      existing.quantity += 1;
      existing.total = existing.quantity * existing.price;
    } else {
      cart.push({
        product: name,
        price: price,
        quantity: 1,
        total: price
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    btn.textContent = "Added";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.disabled = false;
    }, 1200);
  });
});
