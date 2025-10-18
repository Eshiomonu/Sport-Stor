document.addEventListener("DOMContentLoaded", () => {
  // ✅ Product Gallery Logic
  const mainImage = document.getElementById("mainImage");
  const thumbnails = document.querySelectorAll(".thumb");
  thumbnails.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      thumbnails.forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
      mainImage.src = thumb.src;
    });
  });

  // ✅ Add to Cart Logic (demo)
  const addToCartBtn = document.getElementById("addToCartBtn");
  addToCartBtn.addEventListener("click", () => {
    const qty = document.getElementById("qty").value;
    const color = document.getElementById("colorSelect").value;
    const size = document.getElementById("sizeSelect").value;
    alert(`Added ${qty} x ${document.getElementById("productTitle").textContent} (${color}, size ${size}) to cart!`);
  });

  // ✅ Review system
  const reviewForm = document.getElementById("reviewForm");
  const reviewList = document.getElementById("reviewList");

  const reviews = [];

  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reviewerName").value.trim();
    const text = document.getElementById("reviewText").value.trim();
    const rating = parseInt(document.getElementById("reviewRating").value);
    if (!name || !text || !rating) return;

    reviews.push({ name, text, rating });
    displayReviews();
    reviewForm.reset();
  });

  function displayReviews() {
    if (reviews.length === 0) {
      reviewList.innerHTML = `<p>No reviews yet. Be the first to review this product.</p>`;
      return;
    }

    reviewList.innerHTML = reviews
      .map(
        (r) => `
      <div class="review-item">
        <strong>${r.name}</strong>
        <div class="stars">${"★".repeat(r.rating)}${"☆".repeat(5 - r.rating)}</div>
        <p>${r.text}</p>
      </div>`
      )
      .join("");
  }

  displayReviews();

  // ✅ Related Products
  const relatedProducts = [
    { id: 101, name: "Smart Watch", price: 120, img: "https://via.placeholder.com/300x220", rating: 4 },
    { id: 102, name: "Fitness Tracker", price: 65, img: "https://via.placeholder.com/300x220", rating: 5 },
    { id: 103, name: "Bluetooth Speaker", price: 55, img: "https://via.placeholder.com/300x220", rating: 4 },
    { id: 104, name: "Sports Bag", price: 45, img: "https://via.placeholder.com/300x220", rating: 5 },
  ];

  const relatedContainer = document.getElementById("relatedProducts");
  relatedContainer.innerHTML = relatedProducts
    .map(
      (p) => `
    <a href="product.html?id=${p.id}" class="product-card">
      <img src="${p.img}" alt="${p.name}">
      <div class="product-info">
        <h4>${p.name}</h4>
        <p>$${p.price.toFixed(2)}</p>
        <div class="stars">${"★".repeat(p.rating)}${"☆".repeat(5 - p.rating)}</div>
      </div>
    </a>`
    )
    .join("");
});
