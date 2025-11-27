

const productList = document.getElementById('product-list');
const filterRating = document.getElementById('filter-rating');
const filterType = document.getElementById('filter-type');
const sortBy = document.getElementById('sort-by');

// Function to render products
function renderProducts(productsToShow) {
  productList.innerHTML = ""; // Clear old list

  productsToShow.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <div class="price">₹${product.price}</div>
      <div class="rating">⭐${product.rating}</div>
      <button class="btn" onclick="window.location.href='product.html?id=${product.id}'">View Details</button>
    `;
    productList.appendChild(card);
  });
}

// Filter and Sort Handler
function filterAndSortProducts() {
  let filtered = products.slice();

  // Filter by rating
  const ratingValue = filterRating.value;
  if (ratingValue !== "all") {
    filtered = filtered.filter(p => p.rating >= Number(ratingValue));
  }

  // Filter by type
  const typeValue = filterType.value;
  if (typeValue !== "all") {
    filtered = filtered.filter(p => p.type === typeValue);
  }

  // Sorting
  const sortValue = sortBy.value;
  if (sortValue === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortValue === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortValue === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  renderProducts(filtered);
}

// Add event listeners
filterRating.addEventListener("change", filterAndSortProducts);
filterType.addEventListener("change", filterAndSortProducts);
sortBy.addEventListener("change", filterAndSortProducts);

// Render initially
renderProducts(products);
    