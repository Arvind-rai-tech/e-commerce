let products = [];
let filteredProducts = [];
let cartCount = 0;

// Fetch Products
async function fetchProducts() {
  try {
    document.getElementById("loader").style.display = "block";

    let res = await fetch("https://fakestoreapi.com/products");
    let data = await res.json();

    products = data;
    filteredProducts = data;

    renderProducts(filteredProducts);
    loadCategories(data);

    document.getElementById("loader").style.display = "none";
  } catch (error) {
    document.getElementById("loader").innerText = "Failed to load products!";
  }
}

// Render Products
function renderProducts(data) {
  let container = document.getElementById("productContainer");
  container.innerHTML = "";

  data.forEach(product => {
    let col = document.createElement("div");
    col.className = "col-md-4 col-sm-6 col-12";

    col.innerHTML = `
      <div class="card p-3">
        <img src="${product.image}" class="card-img-top">
        <h6>${product.title}</h6>
        <p>$${product.price}</p>
        <p>${product.category}</p>
        <button class="btn btn-primary mb-2" onclick="showDetails(${product.id})">View</button>
        <button class="btn btn-success" onclick="addToCart()">Add to Cart</button>
      </div>
    `;

    container.appendChild(col);
  });
}

// Load Categories
function loadCategories(data) {
  let categories = [...new Set(data.map(p => p.category))];
  let dropdown = document.getElementById("categoryFilter");

  categories.forEach(cat => {
    let option = document.createElement("option");
    option.value = cat;
    option.innerText = cat;
    dropdown.appendChild(option);
  });
}

// Filter by Category
document.getElementById("categoryFilter").addEventListener("change", function () {
  let value = this.value;

  if (value === "all") {
    filteredProducts = products;
  } else {
    filteredProducts = products.filter(p => p.category === value);
  }

  renderProducts(filteredProducts);
});

// Search Function
document.getElementById("searchInput").addEventListener("input", function () {
  let search = this.value.toLowerCase();

  let result = filteredProducts.filter(p =>
    p.title.toLowerCase().includes(search)
  );

  renderProducts(result);
});

// Sorting
document.getElementById("sortPrice").addEventListener("change", function () {
  let value = this.value;

  if (value === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (value === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  renderProducts(filteredProducts);
});

// Show Product Details
function showDetails(id) {
  let product = products.find(p => p.id === id);

  document.getElementById("modalTitle").innerText = product.title;
  document.getElementById("modalDesc").innerText = product.description;
  document.getElementById("modalPrice").innerText = product.price;
  document.getElementById("modalRating").innerText = product.rating.rate;

  let modal = new bootstrap.Modal(document.getElementById("productModal"));
  modal.show();
}

// Add to Cart
function addToCart() {
  cartCount++;
  document.getElementById("cartCount").innerText = cartCount;
}

// Initialize
fetchProducts();