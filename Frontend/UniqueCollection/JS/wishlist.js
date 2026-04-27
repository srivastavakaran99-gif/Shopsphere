// const container = document.getElementById("wishlistGrid");
// const countEl = document.getElementById("wishlistCount");

// let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

// // 🔥 OPEN PRODUCT (CORRECT WAY)
// function openFromWishlist(index) {
//   const product = wishlist[index];

//   localStorage.setItem("selectedProduct", JSON.stringify(product));

//   window.location.href = "/product.html";
// }

// // 🔥 RENDER
// function renderWishlist() {

//   container.innerHTML = "";

//   if (wishlist.length === 0) {
//     container.innerHTML = "<p>No items in wishlist</p>";
//     countEl.innerText = "(0)";
//     return;
//   }

//   wishlist.forEach((p, index) => {
//     container.innerHTML += `
//       <div 
//         onclick="openFromWishlist(${index})"
//         class="bg-white p-4 rounded shadow flex flex-col h-[320px] cursor-pointer">

//         <!-- IMAGE -->
//         <div class="h-40 flex items-center justify-center bg-gray-100 rounded">
//           <img src="${p.image}" class="h-full object-contain">
//         </div>

//         <!-- CONTENT -->
//         <div class="flex flex-col flex-1 mt-2">

//           <h3 class="font-semibold text-sm line-clamp-2 h-[40px] overflow-hidden">
//             ${p.name}
//           </h3>

//           <p class="text-yellow-500 text-sm">⭐ ${p.rating}</p>

//           <p class="text-brand font-bold">₹${p.price}</p>

//           <!-- ❗ IMPORTANT -->
//           <button 
//             onclick="event.stopPropagation(); removeWishlist(${p.id})"
//             class="mt-auto text-red-500 border py-1 rounded">
//             ❤️ Remove
//           </button>

//         </div>

//       </div>
//     `;
//   });

//   countEl.innerText = `(${wishlist.length})`;
// }

// // 🔥 REMOVE
// function removeWishlist(id) {
//   wishlist = wishlist.filter(p => p.id !== id);

//   localStorage.setItem("wishlist", JSON.stringify(wishlist));

//   renderWishlist();
// }

// // INIT
// renderWishlist();
const container = document.getElementById("wishlistGrid");
const countEl = document.getElementById("wishlistCount");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function openFromWishlist(id) {
  localStorage.setItem("productId", id); // ✅ correct id save
  window.location.href = "/product.html";
}

function renderWishlist() {
  container.innerHTML = "";

  if (wishlist.length === 0) {
    container.innerHTML = "<p>No items in wishlist</p>";
    countEl.innerText = "(0)";
    return;
  }

  wishlist.forEach((p) => {
    container.innerHTML += `
      <div 
        onclick="openFromWishlist(${p.id})"
        class="bg-white p-4 rounded shadow flex flex-col h-[320px] cursor-pointer">

        <!-- IMAGE -->
        <div class="h-40 flex items-center justify-center bg-gray-100 rounded">
          <img src="${p.image}" class="h-full object-contain">
        </div>

        <!-- CONTENT -->
        <div class="flex flex-col flex-1 mt-2">

          <h3 class="font-semibold text-sm line-clamp-2 h-[40px] overflow-hidden">
            ${p.name}
          </h3>

          <p class="text-yellow-500 text-sm">⭐ ${p.rating}</p>

          <p class="text-brand font-bold">₹${p.price}</p>

          <button 
            onclick="event.stopPropagation(); removeWishlist(${p.id})"
            class="mt-auto text-red-500 border py-1 rounded">
            ❤️ Remove
          </button>

        </div>

      </div>
    `;
  });

  countEl.innerText = `(${wishlist.length})`;
}

function removeWishlist(id) {
  wishlist = wishlist.filter(p => p.id !== id);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  renderWishlist();
}

renderWishlist();