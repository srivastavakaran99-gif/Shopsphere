// ================= LOAD ORDERS =================
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// ================= RENDER ORDERS =================
function renderOrders() {

  const container = document.getElementById("ordersContainer");
  container.innerHTML = "";

  if (!orders || orders.length === 0) {
    container.innerHTML = "<p class='text-center text-gray-500'>No Orders Found</p>";
    return;
  }

  orders.forEach((order) => {

    let paymentText = "";

    if (order.paymentMethod === "COD") {
      paymentText = `Pay on Delivery: ₹${order.total}`;
    } else {
      paymentText = `Paid: ₹${order.total}`;
    }

    container.innerHTML += `
      <div class="bg-white p-4 rounded shadow flex gap-4 mb-4">

        <!-- IMAGE -->
        <img src="${order.image}" 
             class="w-32 h-32 object-contain bg-gray-100 rounded">

        <!-- DETAILS -->
        <div class="flex flex-col flex-1">

          <h2 class="font-semibold text-lg">${order.name}</h2>

          <p class="text-gray-600">Size: ${order.size}</p>
          <p class="text-gray-600">Quantity: ${order.quantity}</p>

          <p class="font-bold text-green-600">${paymentText}</p>

          <p class="text-sm text-gray-500 mt-1">
            Status: ${order.status || "Placed"}
          </p>

          <!-- BUTTONS -->
          <div class="mt-auto flex gap-2 mt-3">

            <button 
              onclick="cancelOrder(${order.id})"
              class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
              Cancel Order
            </button>

            <button 
              onclick="trackOrder(${order.id})"
              class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
              Track Order
            </button>

          </div>

        </div>

      </div>
    `;
  });
}

// ================= CANCEL ORDER =================
function cancelOrder(id) {

  if (!confirm("Are you sure you want to cancel this order?")) return;

  orders = orders.filter(order => order.id !== id);

  localStorage.setItem("orders", JSON.stringify(orders));

  renderOrders();
}

// ================= TRACK ORDER =================
function trackOrder(id) {

  localStorage.setItem("trackId", id);

  window.location.href = "/UniqueCollection/tracking.html";
}

// ================= INIT =================
renderOrders();