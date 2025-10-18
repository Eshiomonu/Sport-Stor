// Sample prototype cart data (3 items)
let cartItems = [
  { id: 1, name: "Running Shoes", price: 89.99, qty: 1, img: "https://via.placeholder.com/100x80" },
  { id: 2, name: "Fitness Watch", price: 120.0, qty: 2, img: "https://via.placeholder.com/100x80" },
  { id: 3, name: "Yoga Mat", price: 25.0, qty: 1, img: "https://via.placeholder.com/100x80" },
];

const cartContainer = document.querySelector(".cart-items");
const subtotalEl = document.getElementById("subtotal");
const taxEl = document.getElementById("tax");
const totalEl = document.getElementById("total");

// Function to render cart items
function renderCart() {
  if (!cartContainer) return;

  cartContainer.innerHTML = cartItems
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>$${item.price.toFixed(2)}</p>
          <div class="quantity-control">
            <button class="qty-btn decrease" data-id="${item.id}">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn increase" data-id="${item.id}">+</button>
          </div>
        </div>
        <div class="cart-item-total">$${(item.price * item.qty).toFixed(2)}</div>
      </div>`
    )
    .join("");

  updateSummary();
}

// Function to calculate and update summary
function updateSummary() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + tax;

  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  taxEl.textContent = `$${tax.toFixed(2)}`;
  totalEl.textContent = `$${total.toFixed(2)}`;
}

// Event: Handle quantity changes
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("increase")) {
    const id = parseInt(e.target.dataset.id);
    const product = cartItems.find((i) => i.id === id);
    if (product) product.qty++;
    renderCart();
  }

  if (e.target.classList.contains("decrease")) {
    const id = parseInt(e.target.dataset.id);
    const product = cartItems.find((i) => i.id === id);
    if (product && product.qty > 1) product.qty--;
    renderCart();
  }
});

// Event: Checkout
document.querySelector(".checkout-btn")?.addEventListener("click", () => {
   window.location.href = "checkout.html";
});

// Initialize
renderCart();
