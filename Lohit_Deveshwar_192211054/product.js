


function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

const productDetailSection = document.getElementById('product-detail');
const productId = getProductIdFromURL();


const product = products.find(p => p.id === productId);


if (!product) {
  productDetailSection.innerHTML = "<p>Product not found.</p>";
} else {
  
  productDetailSection.innerHTML = `
    <div class="product-card" style="max-width:400px; margin: 2rem auto;">
      <img src="${product.image}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <div class="price">₹${product.price}</div>
      <div class="rating">Rating: ⭐${product.rating}</div>
      <p>${product.description}</p>
      <button class="btn" id="add-to-cart">Add to Cart</button>
      <button class="btn" id="buy-now" style="margin-left: 0.7rem;">Buy Now</button>
    </div>
  `;
}


const cartCountSpan = document.getElementById('cart-count');

function updateCartCountDisplay() {
  const count = Number(localStorage.getItem("cartCount")) || 0;
  if (cartCountSpan) cartCountSpan.textContent = count;
}
updateCartCountDisplay();

const addToCartBtn = document.getElementById('add-to-cart');
const buyNowBtn = document.getElementById('buy-now');

if (addToCartBtn) {
  addToCartBtn.addEventListener('click', function() {
    let count = Number(localStorage.getItem("cartCount")) || 0;
    localStorage.setItem("cartCount", count + 1);
    updateCartCountDisplay();
  });
}

if (buyNowBtn) {
  buyNowBtn.addEventListener('click', function() {
    window.location.href = "order.html";
  });
}
