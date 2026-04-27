//-------------------------------------------------
// ================= MODE =================
let mode = "login";
const signupBtn = document.querySelector(".signupbtn");
const loginBtn = document.querySelector(".loginbtn");
console.log(signupBtn, loginBtn);
// ================= OPEN MODAL =================

signupBtn.addEventListener("click", () => {
  mode = "signup";
  if (localStorage.getItem("mode")) {
    localStorage.removeItem("mode");
  }
  localStorage.setItem("mode", JSON.stringify(mode));
  let a = localStorage.getItem(mode);
  let b = JSON.parse(a);
  console.log(b);
});

loginBtn.addEventListener("click", () => {
  mode = "login";
  if (localStorage.getItem("mode")) {
    localStorage.removeItem("mode");
  }
  localStorage.setItem("mode", JSON.stringify(mode));
});

let allProducts = [];

// ===============================
// 🛍️ NAVIGATION
// ===============================
function goToCart() {
  window.location.href = "cart.html";
}
function goToorders() {
  window.location.href = "/UniqueCollection/orders.html";
}

function openProduct(id) {
  console.log("product id",id)
  localStorage.setItem("productId", id);
  window.location.href = "/UniqueCollection/product.html";
}

function goToLogin() {
  window.location.href = "/UniqueCollection/login.html";
}

function goToSignup() {
  window.location.href = "/UniqueCollection/signup.html";
}

// ===============================
// 🛒 BAG COUNT UPDATE
// ===============================
function updateBagCount() {
  let count = 0;

  for (let i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);

    if (key.startsWith("product_")) {
      count++;
    }
  }

  const el = document.querySelector(".bag-count");
  if (el) el.innerText = count;
}

// ===============================
// ❤️ WISHLIST
// ===============================
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function toggleWishlist(id, btn) {
  const product = allProducts.find((p) => p.id === id);

  if (!product) return;

  const index = wishlist.findIndex((p) => p.id === id);

  if (index === -1) {
    // ✅ ADD FULL PRODUCT
    wishlist.push(product);

    btn.innerText = "❤️ Added";
    btn.style.color = "red";
  } else {
    // ❌ REMOVE
    wishlist.splice(index, 1);

    btn.innerText = "🤍 Wishlist";
    btn.style.color = "black";
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}
window.addEventListener("focus", () => {
  wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  renderProducts(allProducts);
});

// ===============================
// 🛒 ADD TO CART (FULL OBJECT)
// ===============================

function addToCart(productId) {
  const product = allProducts.find((p) => p.id === productId);

  if (!product) return;

  const key = "product_" + productId;

  const existing = localStorage.getItem(key);

  if (existing) {
    let parsed = JSON.parse(existing);
    parsed.quantity += 1;
    localStorage.setItem(key, JSON.stringify(parsed));
  } else {
    localStorage.setItem(
      key,
      JSON.stringify({
        ...product,
        quantity: 1,
        size: "M",
        selected: false,
      }),
    );
  }

  updateBagCount();
}

// ===============================
// 💱 PRICE CONVERSION
// ===============================
function convertToINR(priceUSD) {
  return Math.round(priceUSD * 83);
}

async function loadProducts() {
  try {

    const res = await fetch("https://dummyjson.com/products?limit=200");
    const data = await res.json();

    const products = data.products.map((item) => {
      return {
        id: item.id,
        name: item.title,
        price: Math.round(item.price * 80),
        image: item.thumbnail,
        rating: item.rating || 4.2,
        description: item.description,
        category: item.category,
      };
    });

    allProducts = products;

    renderProducts(products);
    updateBagCount();

  } catch (err) {
    console.log("API Error:", err);
  }
}
// ===============================
// 🧠 RENDER PRODUCTS (FIXED UI)
// ===============================
function renderProducts(products) {
  if (!products) {
    return alert("product no available");
  }
  currentProducts = [...products]; // ⭐ IMPORTANT (copy save)
  const productGrid = document.querySelector("#productGrid");
  productGrid.innerHTML = "";

  products.forEach((p) => {
    const isWishlisted = wishlist.some((w) => w.id === p.id);
    productGrid.innerHTML += `
      <div class="bg-white p-4 rounded shadow flex flex-col justify-between h-[420px]" onclick="openProduct(${p.id})">
    
        <!-- IMAGE -->
        <div class="h-48 w-full flex items-center justify-center overflow-hidden rounded bg-gray-100">
          <img src="${p.image}" class="h-full w-full object-contain" />
        </div>

        <!-- INFO -->
        <div class="mt-3 flex flex-col flex-1">

          <h3 class="font-semibold h-[48px] overflow-hidden line-clamp-2">
            ${p.name}
          </h3>

          <p class="text-sm text-yellow-500">⭐ ${p.rating}</p>

          <p class="text-brand font-bold">₹${p.price}</p>
        </div>

        <!-- BUTTONS -->
        <div class="mt-auto">

          <button
            onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)"
            class="w-full border py-2 rounded mt-2  ${isWishlisted ? "text-red-500" : ""}">
               ${isWishlisted ? "❤️ Added" : "🤍 Wishlist"}
          </button>

        </div>
      </div>
    `;
  });
}
// ===============================
// 🔐 PROFILE LOGIN LOGIC
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const loginBtn = document.querySelector(".loginbtn");
  const signupBtn = document.querySelector(".signupbtn");
  const logoutBtn = document.getElementById("logoutBtn");

  if (user) {
    loginBtn?.classList.add("hidden");
    signupBtn?.classList.add("hidden");
    logoutBtn?.classList.remove("hidden");

    const h3 = document.querySelector("h3");
    if (h3) h3.innerText = `Welcome, ${user.name}`;
  }

  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    loginBtn?.classList.remove("hidden");
    signupBtn?.classList.remove("hidden");
    logoutBtn.classList.add("hidden");
  });
});

// ===============================
// 🚀 INIT
// ===============================
loadProducts();
//====================================================================
//=====================================================================

// ================= SEARCH =================
const searchInput = document.getElementById("searchInput");
const searchIcon = document.getElementById("searchIcon");
console.log(searchInput);
console.log(searchIcon);

function showLoader() {
  document.getElementById("loader").classList.remove("hidden");
}

function hideLoader() {
  document.getElementById("loader").classList.add("hidden");
}

function handleSearch() {
  let query = searchInput.value.trim().toLowerCase();

  showLoader();

  setTimeout(() => {

    if (!query) {
      renderProducts(allProducts);
      hideLoader();
      return;
    }

    let filtered = allProducts.filter((p) => {

      return (
        (p.name || "").toLowerCase().includes(query) ||
        (p.description || "").toLowerCase().includes(query) ||
        (p.category || "").toLowerCase().includes(query) ||
        (p.brand || "").toLowerCase().includes(query) ||
        (p.tags || []).join(" ").toLowerCase().includes(query) ||
        (p.availabilityStatus || "").toLowerCase().includes(query)
      );
    });

    // 🔥 fallback smart search
    if (filtered.length === 0) {

      filtered = allProducts.filter((p) => {
        return (
          (p.name || "").toLowerCase().includes(query[0]) ||
          (p.category || "").toLowerCase().includes(query[0]) ||
          (p.brand || "").toLowerCase().includes(query[0])
        );
      });

      // last fallback: random suggestions
      if (filtered.length === 0) {
        filtered = allProducts
          .sort(() => 0.5 - Math.random())
          .slice(0, 6);
      }
    }

    console.log("SMART SEARCH RESULT:", filtered);

    renderProducts(filtered);

    hideLoader();
    searchInput.value = "";

  }, 500);
}
// ================= EVENTS =================

//clcik krne pr
searchIcon.addEventListener("click", handleSearch);
//enter krne pr
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  loadProducts();
});
//-----------------------price filter
let currentProducts = []; // jo currently screen pe hai
document.querySelectorAll(".sort-btn").forEach((btn) => {
  btn.addEventListener("click", (event) => {
    // console.log("II",event.target)
    const type = btn.getAttribute("data-sort");
    // console.log("III",type)
    sortProducts(type);
  });
});
function sortProducts(type) {
  let sorted = [...currentProducts];

  if (type === "low-high") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (type === "high-low") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (type === "popularity") {
    sorted = sorted.filter((p) => p.rating >= 4);
  } else if (type === "recommended") {
    sorted.sort((a, b) => a.price - b.price); // low price first
  }

  renderProducts(sorted);
}
async function loadApiData() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=200");
    const data = await res.json();

    let products = data.products;

    // 🔥 ALL PRODUCTS ARRAY
    console.log("ALL PRODUCTS:", products);

    // 🔥 UNIQUE CATEGORIES ARRAY
    let categories = [...new Set(products.map(p => p.category))];

    console.log("ALL CATEGORIES:", categories);

    // 🔥 CATEGORY WISE GROUPING (VERY USEFUL)
    let categoryMap = {};

    products.forEach(product => {
      if (!categoryMap[product.category]) {
        categoryMap[product.category] = [];
      }
      categoryMap[product.category].push(product);
    });

    console.log("CATEGORY MAP:", categoryMap);

  } catch (err) {
    console.log("Error:", err);
  }
}

loadApiData();