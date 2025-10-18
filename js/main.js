// header.js — hamburger toggle, offcanvas close, cart count example
(function () {
  const hamburger = document.getElementById('hamburgerBtn');
  const offcanvas = document.getElementById('offcanvasMenu');
  const offcanvasClose = document.getElementById('offcanvasClose');
  const cartCountEl = document.getElementById('cartCount');
  const searchForm = document.getElementById('siteSearch');

  // Toggle off-canvas menu
  function openMenu() {
    offcanvas.classList.add('open');
    offcanvas.setAttribute('aria-hidden', 'false');
    hamburger.setAttribute('aria-expanded', 'true');
    // trap focus could be added here for better accessibility
  }
  function closeMenu() {
    offcanvas.classList.remove('open');
    offcanvas.setAttribute('aria-hidden', 'true');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.focus();
  }

  hamburger.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true';
    if (expanded) closeMenu();
    else openMenu();
  });

  offcanvasClose.addEventListener('click', closeMenu);

  // close when clicking overlay (outside of offcanvas-inner)
  offcanvas.addEventListener('click', (e) => {
    if (e.target === offcanvas) closeMenu();
  });

  // ESC to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (offcanvas.classList.contains('open')) closeMenu();
    }
  });

  // demo: read cart count from localStorage (if you use it)
  function refreshCartCount() {
    try {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const total = cart.reduce((s, item) => s + (item.quantity || 1), 0);
      cartCountEl.textContent = total || 0;
    } catch (err) {
      cartCountEl.textContent = 0;
    }
  }
  refreshCartCount();

  // Optional: simple search behavior (prevent page reload and log query)
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('searchInput').value.trim();
    if (!q) {
      // consider focusing input or showing suggestions
      document.getElementById('searchInput').focus();
      return;
    }
    // Replace with real search navigation or filtering
    window.location.href = `/search?q=${encodeURIComponent(q)}`;
  });
})();



let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// nextBtn.addEventListener("click", nextSlide);
// prevBtn.addEventListener("click", prevSlide);

// Auto slide every 5 seconds
setInterval(nextSlide, 5000);

document.addEventListener("DOMContentLoaded", function () {
  const products = {
    men: [
      { name: "Running Shoes", price: 89.99, img: "assets/images/products/men/cap.jpg", rating: 4 },
      { name: "Football Boots", price: 120.00, img: "assets/images/products/men/cap.jpg", rating: 5 },
      { name: "Sneakers", price: 69.50, img: "assets/images/products/men/cap.jpg", rating: 4 },
      { name: "Trail Shoes", price: 110.99, img: "assets/images/products/men/cap.jpg", rating: 5 },
    ],
    women: [
      { name: "Yoga Mat", price: 29.99, img: "assets/images/products/men/sweater.jpg", rating: 4 },
      { name: "Dumbbells", price: 49.99, img: "assets/images/products/men/sweater.jpg", rating: 5 },
      { name: "Resistance Bands", price: 19.99, img: "assets/images/products/men/sweater.jpg", rating: 4 },
      { name: "Workout Gloves", price: 15.00, img: "assets/images/products/men/sweater.jpg", rating: 4 },
    ],
    kids: [
      { name: "Water Bottle", price: 12.50, img: "assets/images/products/men/sweater.jpg", rating: 4 },
      { name: "Gym Bag", price: 45.00, img: "assets/images/products/men/sweater.jpg", rating: 5 },
      { name: "Cap", price: 18.00, img: "assets/images/products/men/sweater.jpg", rating: 3 },
      { name: "Socks", price: 10.00, img: "assets/images/products/men/sweater.jpg", rating: 4 },
    ],
    sport: [
      { name: "Camping Tent", price: 150.00, img: "assets/images/products/men/sweater.jpg", rating: 5 },
      { name: "Backpack", price: 85.00, img: "assets/images/products/men/sweater.jpg", rating: 4 },
      { name: "Hiking Boots", price: 130.00, img: "assets/images/products/men/sweater.jpg", rating: 5 },
      { name: "Lantern", price: 25.00, img: "assets/images/products/men/sweater.jpg", rating: 4 },
    ],
  };

  const productGrid = document.getElementById("productGrid");
  const buttons = document.querySelectorAll(".category-buttons button");

  // Render products function
  function renderProducts(category) {
    if (!productGrid) return; // prevent errors if section not on page

    productGrid.classList.remove("fade-in");
    productGrid.innerHTML = products[category]
      .map(
        (p) => `
      <div class="product-card">
        <span class="wishlist">&#9829;</span>
        <img src="${p.img}" alt="${p.name}">
        <div class="product-info">
          <h4>${p.name}</h4>
          <p>$${p.price.toFixed(2)}</p>
          <div class="stars">${"★".repeat(p.rating)}${"☆".repeat(5 - p.rating)}</div>
        </div>
      </div>`
      )
      .join("");

    setTimeout(() => {
      productGrid.classList.add("fade-in");
    }, 50);
  }

  // Default category
  renderProducts("men");

  // Handle category button click
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.category);
    });
  });

  // Wishlist toggle
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("wishlist")) {
      e.target.classList.toggle("active");
    }
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const recentProducts = [
    { id: 1, name: "Running Shoes", price: 89.99, img: "assets/images/products/men/sweater.jpg", rating: 4 },
    { id: 2, name: "Fitness Tracker", price: 59.99, img: "assets/images/products/men/sweater.jpg", rating: 5 },
    { id: 3, name: "Smart Watch", price: 120.0, img: "assets/images/products/men/sweater.jpg", rating: 4 },
    { id: 4, name: "Yoga Mat", price: 25.0, img: "assets/images/products/men/sweater.jpg", rating: 4 },
    { id: 5, name: "Dumbbells Set", price: 45.99, img: "assets/images/products/men/sweater.jpg", rating: 5 },
    { id: 6, name: "Sports Bag", price: 34.99, img: "assets/images/products/men/sweater.jpg", rating: 4 },
    { id: 7, name: "Cycling Helmet", price: 75.0, img: "assets/images/products/men/sweater.jpg", rating: 5 },
    { id: 8, name: "Hiking Boots", price: 110.0, img: "assets/images/products/men/sweater.jpg", rating: 4 },
  ];

  const productGrid = document.getElementById("recentProductGrid");
  const seeMoreBtn = document.getElementById("seeMoreBtn");

  // ✅ Render products safely after DOM load
  if (productGrid) {
    const html = recentProducts
      .map(
        (p) => `
        <a href="product.html?id=${p.id}" class="product-card">
          <span class="wishlist">&#9829;</span>
          <img src="${p.img}" alt="${p.name}">
          <div class="product-info">
            <h4>${p.name}</h4>
            <p>$${p.price.toFixed(2)}</p>
            <div class="stars">${"★".repeat(p.rating)}${"☆".repeat(5 - p.rating)}</div>
          </div>
        </a>`
      )
      .join("");

    productGrid.innerHTML = html;
  }

  // ✅ Wishlist toggle
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("wishlist")) {
      e.preventDefault();
      e.target.classList.toggle("active");
    }
  });

  // ✅ “See More Products” redirect
  if (seeMoreBtn) {
    seeMoreBtn.addEventListener("click", () => {
      window.location.href = "products.html";
    });
  }
});
