document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkoutForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (paymentMethod === "paystack") {
      alert("Redirecting to Paystack for secure payment...");
      window.location.href = "https://paystack.com/";
    } else if (paymentMethod === "stripe") {
      alert("Redirecting to Stripe checkout...");
      window.location.href = "https://stripe.com/";
    } else {
      alert("Order placed successfully! You will pay on delivery.");
    }
  });
});
