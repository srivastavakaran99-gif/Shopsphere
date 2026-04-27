
function goBack() {
  window.location.href = "/UniqueCollection/index.html";
}
// ================= GLOBAL =================
let products = null;
let currentIndex = 0;
let sliderInterval = null;
function getSelectedSize() {
  let selected = document.querySelector(".size");
  return selected ? selected.innerText : null;
}
// ================= FETCH PRODUCT (COMBINED API) =================

async function fetchProducts() {
  try {
    let id = localStorage.getItem("productId");

    if (!id) {
      alert("Product not found!");
      window.location.href = "index.html";
      return;
    }

    // 🔥 ONLY DummyJSON API
    let res = await fetch(`https://dummyjson.com/products/${id}`);
    let data = await res.json();

    console.log("API DATA:", data);

    // ================= FINAL PRODUCT OBJECT =================
    products = {
      id: data.id,
      name: data.title,
      price: Math.round(data.price * 80),
      images: data.images || [data.thumbnail],
      description: data.description,
      category: data.category,
      brand: data.brand,
      rating: data.rating || 4,
      stock: data.stock || 10,

      // optional useful fields
      tags: data.tags || [],
      availability: data.availabilityStatus || "In Stock",
      shipping: data.shippingInformation || "3-5 Days Delivery",
      return: data.returnPolicy || "7-Days return policy",

      // keep compatibility (if UI already uses this)
      reviews: data.reviews || []
    };

    console.log("FINAL PRODUCT:", products);

    renderProduct();
    startAutoSlider();

  } catch (error) {
    console.error("Error fetching product:", error);
  }
}
// ================= RENDER PRODUCT =================
function renderProduct() {
  document.getElementById("productName").innerText = products.name;
  document.getElementById("productPrice").innerText = "₹" + products.price;
  document.getElementById("mainImage").src = products.images[0];

  // ⭐ Rating
  let ratingBox = document.getElementById("ratingBox");
  console.log(ratingBox)
  if (ratingBox) {
    ratingBox.innerText = `★ ${products.rating}`;
  }else{
    console.log("ERROR--> ratingbox not access")
  }

  // 📦 Stock
  let stockBox = document.getElementById("stockBox");
  if (stockBox) {
    stockBox.innerText =
      products.stock > 0 ? "✔ In Stock" : "❌ Out of Stock";
  }

  // 🚚 Shipping
  let shippingBox = document.getElementById("shippingBox");
  if (shippingBox) {
    shippingBox.innerHTML = `
      🚚 Delivery: ${products.shipping} <br>
      ↩ Return Policy: ${products.return}<br>
      Current Stock: ${products.availability}<br>
      💰 Cash on Delivery Available
    `;
  }

  // 💬 Reviews
  let reviewBox = document.getElementById("reviewBox");
  if (reviewBox) {
    if (!products.reviews || products.reviews.length === 0) {
      reviewBox.innerHTML = "<p>No reviews available</p>";
    } else {
      reviewBox.innerHTML = products.reviews
        .slice(0, 3)
        .map(r => `
          <h3>Customer :${r.reviewerName || "User"}    </h3>
          <p>comment :${r.comment || "Nice product"} - rating :⭐${r.rating || "5"}</p>
          <br>
        `)
        .join("");
    }
  }
}

// ================= AUTO IMAGE SLIDER =================
function startAutoSlider() {
  if (sliderInterval) clearInterval(sliderInterval);

  sliderInterval = setInterval(() => {
    nextImage();
  }, 3000);
}

// ================= MANUAL SLIDER =================
function nextImage() {
  currentIndex = (currentIndex + 1) % products.images.length;
  document.getElementById("mainImage").src = products.images[currentIndex];
}

function prevImage() {
  currentIndex =
    (currentIndex - 1 + products.images.length) % products.images.length;
  document.getElementById("mainImage").src = products.images[currentIndex];
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  fetchProducts();
});
//====================================
function toggleSpecs() {
  let box = document.getElementById("specBox");
  let spec = document.getElementById("specContent");

  box.classList.toggle("hidden");

  // 🔥 IMPORTANT: jab open ho tab data inject karo
  if (!box.classList.contains("hidden")) {

    if (!products) {
      spec.innerHTML = "<p>Loading...</p>";
      return;
    }

    spec.innerHTML = `
      <p><strong>Description:</strong> ${products.description || "N/A"}</p>
      <p><strong>Category:</strong> ${products.category || "N/A"}</p>
      <p><strong>Rating:</strong> ${products.rating} ⭐</p>
      <p><strong>Current Stock:</strong> ${products.availability}</p>
    `;
  }
}
// ================= addtocart1 =================

let cartsize = 0;
let selectedSize = null;

// ================= PRODUCT DATA =================
function productdata() {

  let storedSize = selectedSize;

  if (!storedSize) {
    alert("Please select size!");
    return null;
  }

  if (localStorage.getItem("cartsize")) {
    cartsize = Number(localStorage.getItem("cartsize")) || 0;
  }

  if (cartsize >= 10) {
    alert("Cart limit reached!");
    return null;
  }

  let id = localStorage.getItem("productId");
  let quantity = Number(document.getElementById("quantity").value);

  if (!id || !quantity) {
    alert("Invalid product data!");
    return null;
  }

  let key = "product_" + id + "_" + storedSize;

  return { id, quantity, key, storedSize };
}
document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll(".size").forEach(btn => {

    btn.addEventListener("click", () => {

      // remove old active
      document.querySelectorAll(".size").forEach(b => {
        b.classList.remove("bg-black", "text-white");
      });

      // add active
      btn.classList.add("bg-black", "text-white");

      // set value
      selectedSize = btn.innerText.trim();

      console.log("Selected Size:", selectedSize);
    });

  });

});
// ================= ADD TO CART =================
function addToCart({ id, quantity, storedSize }) {

  if (!localStorage.getItem("user")) {
    return alert("Please Login First!");
  }

  const key = "product_" + id + "_" + storedSize;

  let existingItem = localStorage.getItem(key);

  if (existingItem) {

    let parsedItem = JSON.parse(existingItem);

    parsedItem.quantity += quantity;

    if (parsedItem.quantity > 5) {
      parsedItem.quantity = 5;
      alert("Max 5 allowed");
    }

    localStorage.setItem(key, JSON.stringify(parsedItem));

  } else {

    let item = {
      id: id,
      name: products.name,
      price: products.price,
      size: storedSize,
      image: products.images[0],
      quantity: quantity
    };

    localStorage.setItem(key, JSON.stringify(item));

    let cartsize = Number(localStorage.getItem("cartsize") || 0);
    localStorage.setItem("cartsize", cartsize + 1);
  }

  alert("Added to cart!");
}

// ================= HANDLER =================
function handleAddToCart() {

  let data = productdata();

  if (!data) return;

  addToCart(data);
}
// ================= BUY NOW =================
// ================= BUY NOW =================
function buyNow() {
  let quantity = Number(document.getElementById("quantity").value);
  if (!localStorage.getItem("user")) {
    return alert("Please Login First!");
  }

  if (!selectedSize) {
    alert("Please select size!");
    return;
  }

  let orderItem = {
    id: products.id,
    name: products.name,
    price: products.price,
    size: selectedSize,
    image: products.images[0],
    quantity: quantity
  };

  localStorage.setItem("buyNowItem", JSON.stringify(orderItem));

  // 🔥 YE LINE MISSING THI
  localStorage.setItem("orderType", "buyNow");

  // redirect bhi hona chahiye
  window.location.href = "/UniqueCollection/checkout.html";
}
// ================= SIZE SELECT =================
const sizes = document.querySelector(".sizes");

sizes.addEventListener("click", (event) => {
  if (event.target.classList.contains("size")) {
    document.querySelectorAll(".size").forEach((btn) => {
      btn.classList.remove("active");
    });

    event.target.classList.add("active");
  }
});

function getSelectedSize() {
  let selected = document.querySelector(".size.active");
  return selected ? selected.innerText : null;
}
