const container = document.querySelector(".cartItems");
const totalItemsEl = document.querySelector(".totalItems");
const totalPriceEl = document.querySelector(".totalPrice");
const finalTotalEl = document.querySelector(".finalTotal");

let products = [];

/* ---------------- LOAD FROM LOCALSTORAGE ---------------- */
function loadCart() {
  products = [];

  for (let i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);

    if (key.startsWith("product_")) {
      let item = JSON.parse(localStorage.getItem(key));

      products.push({
        ...item,
        key: key, // 🔥 ORIGINAL KEY SAVE
        quantity: item.quantity || 1,
        selected: item.selected || false,
        size: item.size || "M"
      });
    }
  }
}

function syncStorage() {

  // 🔥 sirf product wale delete karo
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith("product_")) {
      localStorage.removeItem(key);
    }
  });

  // 🔥 same key se dobara save karo
  products.forEach((p) => {
    localStorage.setItem(p.key, JSON.stringify(p));
  });

  // 🔥 cart count update
  localStorage.setItem("cartsize", products.length);
}

function renderCart() {
  container.innerHTML = "";

  products.forEach((p, i) => {
    container.innerHTML += `
      <div class="bg-white p-4 rounded shadow flex gap-4 items-center">

        <input type="checkbox" class="select" data-index="${i}" ${p.selected ? "checked" : ""} />

        <div class="w-28 h-32 bg-gray-100 rounded overflow-hidden">
          <img src="${p.image}" class="w-full h-full object-cover">
        </div>

        <div class="flex-1">
          <h3 class="font-semibold">${p.name}</h3>

          <div class="mt-1 text-sm">
            Size:
            <select class="size border px-2 py-1 rounded" data-index="${i}">
              <option ${p.size === "S" ? "selected" : ""}>S</option>
              <option ${p.size === "M" ? "selected" : ""}>M</option>
              <option ${p.size === "L" ? "selected" : ""}>L</option>
              <option ${p.size === "XL" ? "selected" : ""}>XL</option>
            </select>
          </div>

          <div class="flex items-center gap-2 mt-2">
            <button class="minus px-2 bg-gray-200" data-index="${i}">-</button>
            <span>${p.quantity}</span>
            <button class="plus px-2 bg-gray-200" data-index="${i}">+</button>
          </div>

          <p class="font-bold text-pink-500 mt-2">₹${p.price}</p>
        </div>

        <button class="delete text-red-500 text-xl" data-index="${i}">🗑</button>

      </div>
    `;
  });

  totalItemsEl.innerText = products.length;

  updateTotal();
  attachEvents();
}

/* ---------------- EVENTS (IMPORTANT FIX: NO DOUBLE BIND) ---------------- */
function attachEvents() {

  // CHECKBOX
  document.querySelectorAll(".select").forEach(cb => {
    cb.onclick = (e) => {
      let i = e.target.dataset.index;
      products[i].selected = e.target.checked;

      syncStorage();
      updateTotal();
    };
  });

  // PLUS
  document.querySelectorAll(".plus").forEach(btn => {
    btn.onclick = (e) => {
      let i = e.target.dataset.index;

      if (products[i].quantity < 5) {
        products[i].quantity++;
      }

      syncStorage();
      renderCart();
    };
  });

  // MINUS
  document.querySelectorAll(".minus").forEach(btn => {
    btn.onclick = (e) => {
      let i = e.target.dataset.index;

      if (products[i].quantity > 1) {
        products[i].quantity--;
      }

      syncStorage();
      renderCart();
    };
  });

  // DELETE
  document.querySelectorAll(".delete").forEach(btn => {
    btn.onclick = (e) => {
      let i = e.target.dataset.index;

      products.splice(i, 1);

      syncStorage();
      renderCart();
    };
  });

  // SIZE CHANGE
  document.querySelectorAll(".size").forEach(sel => {
    sel.onchange = (e) => {
      let i = e.target.dataset.index;

      products[i].size = e.target.value;

      // 🔥 KEY UPDATE (VERY IMPORTANT)
      products[i].key = "product_" + products[i].id + "_" + e.target.value;

      syncStorage();
    };
  });
}

function updateTotal() {
  let total = 0;

  products.forEach(p => {
    if (p.selected) {
      total += p.price * p.quantity;
    }
  });

  totalPriceEl.innerText = "₹" + total;
  finalTotalEl.innerText = "₹" + total;
}
/* ---------------- PLACE ORDER ---------------- */
function placeorder() {
  let selected = products.filter(p => p.selected);

  if (selected.length === 0) {
    alert("Please select at least one product!");
    return;
  }

  localStorage.setItem("order", JSON.stringify(selected));
    localStorage.setItem("orderType", "addtocart");
  window.location.href = "/UniqueCollection/Checkout.html";
}

/* ---------------- INIT ---------------- */
loadCart();
renderCart();
function goBack() {
  window.location.href = "/UniqueCollection/product.html";
}