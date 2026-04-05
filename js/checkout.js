/* =========================
   CHECKOUT PAGE LOGIC
========================= */

const orderItemsContainer = document.getElementById("orderItems");
const subtotalEl = document.getElementById("subtotal");
const shippingEl = document.getElementById("shipping");
const grandTotalEl = document.getElementById("grandTotal");
const placeOrderBtn = document.getElementById("placeOrderBtn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderSummary() {
  orderItemsContainer.innerHTML = "";

  if (cart.length === 0) {
    orderItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    updateTotals();
    return;
  }

  cart.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "order-item";

    row.innerHTML = `
  <div class="summary-item">
    <img src="assets/images/img1.jpg" class="summary-img" />

    <div class="summary-info">
      <p class="summary-name">${item.product}</p>
      <p class="summary-price">₹${item.price}</p>

      <div class="summary-qty">
        <button class="decrease">−</button>
        <span>${item.quantity}</span>
        <button class="increase">+</button>
      </div>
    </div>

    <div class="summary-right">
      <p class="summary-total">₹${item.total}</p>
      <button class="remove-btn">✕</button>
    </div>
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

    orderItemsContainer.appendChild(row);
  });

  updateTotals();
}

function updateTotals() {
  const subtotal = cart.reduce((sum, i) => sum + i.total, 0);
  subtotalEl.textContent = subtotal;
  shippingEl.textContent = subtotal ? 100 : 0;
  grandTotalEl.textContent = subtotal + (subtotal ? 100 : 0);
}

function sync() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderSummary();
}

placeOrderBtn.onclick = () => {
  if (!cart.length) return alert("Cart is empty");
  localStorage.removeItem("cart");
  window.location.href = "success.html";
};

renderSummary();
