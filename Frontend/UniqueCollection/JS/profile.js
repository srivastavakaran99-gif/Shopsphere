const profileMenu = document.getElementById("profileMenu");
const profileBtn = document.getElementById("profileBtn");

// 🔥 BUTTON CLICK
profileBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // important
  profileMenu.classList.toggle("hidden");
});

// 🔥 OUTSIDE CLICK CLOSE
document.addEventListener("click", () => {
  profileMenu.classList.add("hidden");
});