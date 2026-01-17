const products = [
  { name: "Laptop", category: "electronics", price: 50000, rating: 4.5 },
  { name: "Mobile Phone", category: "electronics", price: 20000, rating: 4.2 },
  { name: "T-Shirt", category: "clothing", price: 800, rating: 4.0 },
  { name: "Jeans", category: "clothing", price: 1500, rating: 4.3 },
  { name: "JavaScript Book", category: "books", price: 600, rating: 4.8 },
  { name: "Novel", category: "books", price: 400, rating: 4.1 }
];

const productContainer = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const sortOption = document.getElementById("sortOption");

function displayProducts(filteredProducts) {
  productContainer.innerHTML = "";

  filteredProducts.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: ₹${product.price}</p>
      <p>Rating: ⭐ ${product.rating}</p>
    `;
    productContainer.appendChild(div);
  });
}

function applyFilters() {
  let filtered = [...products];

  const category = categoryFilter.value;
  const minPrice = parseInt(minPriceInput.value);
  const maxPrice = parseInt(maxPriceInput.value);

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (!isNaN(minPrice)) {
    filtered = filtered.filter(p => p.price >= minPrice);
  }

  if (!isNaN(maxPrice)) {
    filtered = filtered.filter(p => p.price <= maxPrice);
  }

  if (sortOption.value === "priceLow") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOption.value === "priceHigh") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortOption.value === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  displayProducts(filtered);
}

categoryFilter.addEventListener("change", applyFilters);
minPriceInput.addEventListener("input", applyFilters);
maxPriceInput.addEventListener("input", applyFilters);
sortOption.addEventListener("change", applyFilters);

displayProducts(products);
