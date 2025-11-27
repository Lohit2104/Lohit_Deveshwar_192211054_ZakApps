// main.js

// Initialize cart count in navbar and cart page
function getCartCount() {
  return Number(localStorage.getItem("cartCount")) || 0;
}

function setCartCount(count) {
  localStorage.setItem("cartCount", count);
  updateCartCountDisplay();
}

function updateCartCountDisplay() {
  const count = getCartCount();
  const cartCountSpans = document.querySelectorAll('#cart-count');
  cartCountSpans.forEach(span => {
    span.textContent = count;
  });

  const cartItemsCount = document.getElementById('cart-items-count');
  if (cartItemsCount) {
    cartItemsCount.textContent = count;
  }
}

// Run on every page load
document.addEventListener("DOMContentLoaded", updateCartCountDisplay);
document.addEventListener("DOMContentLoaded", function () {
  updateCartCountDisplay();

  const proceedBtn = document.getElementById('proceed-buy');
  if (proceedBtn) {
    proceedBtn.addEventListener('click', function () {
      const count = getCartCount();
      if (count === 0) {
        alert("Your cart is empty. Please add items before proceeding to buy.");
        return; // stop here, do not go to order page
      }
      window.location.href = "order.html";
    });
  }
});
