
// ================= PAYMENT OPTION UI =================

const debit = document.getElementById("debit");
const credit = document.getElementById("credit");
const upi = document.getElementById("upi");
const cod = document.getElementById("cod");
const razorpay = document.getElementById("razorpay");

const cardDetails1 = document.querySelector(".card-details1");
const cardDetails2 = document.querySelector(".card-details2");
const upiDetails = document.querySelector(".upi-details");

debit.addEventListener("change", () => {
  cardDetails1.style.display = "block";
  cardDetails2.style.display = "none";
  upiDetails.style.display = "none";
});

credit.addEventListener("change", () => {
  cardDetails2.style.display = "block";
  upiDetails.style.display = "none";
  cardDetails1.style.display = "none";
});

upi.addEventListener("change", () => {
  cardDetails1.style.display = "none";
  cardDetails2.style.display = "none";
  upiDetails.style.display = "block";
});

cod.addEventListener("change", () => {
  cardDetails1.style.display = "none";
  cardDetails2.style.display = "none";
  upiDetails.style.display = "none";
});

razorpay.addEventListener("change", () => {
  cardDetails1.style.display = "none";
  cardDetails2.style.display = "none";
  upiDetails.style.display = "none";
});

function placeOrder() {

  let buyNowItem = JSON.parse(localStorage.getItem("buyNowItem"));
  let checkoutItems = JSON.parse(localStorage.getItem("checkoutItems"));
  let user = JSON.parse(localStorage.getItem("userDetails"));

  let items = [];

  // ================= PICK ITEMS =================
  if (buyNowItem) {
    items.push(buyNowItem);
  }

  if (checkoutItems && checkoutItems.length > 0) {
    items = checkoutItems;
  }

  if (!items.length || !user) {
    return alert("Something went wrong!");
  }

  // ================= PAYMENT METHOD =================
  let paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;

  if (!paymentMethod) {
    return alert("Please select payment method");
  }

  // ================= CREATE ORDERS =================
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  items.forEach(item => {

    let order = {
      id: Date.now() + Math.random(),
      name: item.name,
      price: item.price,
      size: item.size,
      quantity: item.quantity,
      image: item.image,
      total: item.price * item.quantity,
      paymentMethod: paymentMethod,
      user: user,
      status: "Placed"
    };

    orders.push(order);
  });

  localStorage.setItem("orders", JSON.stringify(orders));

  // ================= CLEANUP =================
  localStorage.removeItem("buyNowItem");
  localStorage.removeItem("checkoutItems");
  localStorage.removeItem("userDetails");

  alert("Order Placed Successfully!");

  window.location.href = "orders.html";
}