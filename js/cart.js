/* =========================
   CART PAGE LOGIC
========================= */

const cartItemsContainer = document.getElementById("cartItems");
const subtotalEl = document.getElementById("cartSubtotal");
const shippingEl = document.getElementById("cartShipping");
const totalEl = document.getElementById("cartTotal");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    cartItemsContainer.innerHTML =
      "<div class='empty-cart'>Your cart is empty.</div>";
    updateTotals();
    return;
  }

  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-row";

    row.innerHTML = `
      <div class="cart-product">
        <img src="assets/images/img1.jpg">
        <span>${item.product}</span>
      </div>
      <div class="cart-price">₹${item.price}</div>
      <div class="cart-quantity">
        <button class="decrease">−</button>
        <span>${item.quantity}</span>
        <button class="increase">+</button>
      </div>
      <div class="cart-total">₹${item.total}</div>
      <div class="cart-action">
        <button class="remove-btn">Remove</button>
      </div>
    `;

    row.querySelector(".decrease").onclick = () => {
      if (item.quantity > 1) {
        item.quantity--;
        item.total = item.quantity * item.price;
        sync();
      }
    };

    row.querySelector(".increase").onclick = () => {
      item.quantity++;
      item.total = item.quantity * item.price;
      sync();
    };

    row.querySelector(".remove-btn").onclick = () => {
      cart.splice(index, 1);
      sync();
    };

    cartItemsContainer.appendChild(row);
  });

  updateTotals();
}

function updateTotals() {
  const subtotal = cart.reduce((sum, i) => sum + i.total, 0);
  subtotalEl.textContent = subtotal;
  shippingEl.textContent = subtotal ? 100 : 0;
  totalEl.textContent = subtotal + (subtotal ? 100 : 0);
}

function sync() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();
