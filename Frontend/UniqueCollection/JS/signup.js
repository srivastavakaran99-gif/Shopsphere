console.log("Signup JS loaded");
const btn = document.querySelector(".signupbtn");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");


const auth = localStorage.getItem("mode")
const mode = JSON.parse(auth)
console.log("I",auth)
console.log("I",mode)



const errorBox = document.getElementById("authError");
btn.addEventListener("click", async () => {
  console.log("hello")
  if (
    !fullnameInput.value ||
    !emailInput.value ||
    !passwordInput.value ||
    !confirmPasswordInput.value
  ) {
    alert("Please fill in all fields!");
    return;
  }
  if (passwordInput.value !== confirmPasswordInput.value) {
    alert("Passwords do not match!");
    return;
  }
  errorBox.innerText = "";
  const name = fullnameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
     if(!email.includes("@")){
      return alert("email is incorrect -- add @")}
      else if(!email.includes("gmail")){
         return alert(" Pls write gmail -- email is incorrect") 
      }
      else if(!email.includes(".com")){
       return alert(" Pls write .com --email is incorrect") 
      }
  let userData;
  if (mode === "signup") {
    if (!name || !email || !password) {
      errorBox.innerText = "All fields are required";
      return;
    }
    userData = { name, email, password };
    console.log("II",userData)
    await signup(userData); // 🔥 object pass
  }

  if (mode === "login") {
    if (!email || !password) {
      errorBox.innerText = "Email & password required";
      return;
    }

    userData = { email, password };
    console.log("II",userData)
    await login(userData); // 🔥 object pass
  }
});

// ================= SIGNUP FUNCTION =================
async function signup({ name, email, password }) {
  try {
    let res = await fetch("http://localhost:4000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    });

    let data = await res.json();
    if (!data) {
      errorBox.innerText = "Signup failed";
      return;
    }

    console.log("III", data);

    if (data && data.success) {
      alert("Signup successful 🎉");

      // ✅ auto login after signup
      nameInput.value = "";
      emailInput.value = "";
      passwordInput.value = "";
    } else {
      errorBox.innerText = data?.message || "Signup failed";
    }
  } catch (err) {
    console.log("Error during signup---------------->:", err);
    errorBox.innerText = "Server error";
  }
}

// ================= LOGIN =================
async function login({ email, password }) {
  try {
    let res = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) throw new Error("Login failed");

    let data = await res.json();
    console.log("III",data)
    if (data?.token) {
      localStorage.setItem("token", data.token);
      alert("Login successful ✅");

      // modal.classList.add("hidden");
      // menu_card.classList.remove("hide");
      // updateHeaderUser();
    } else {
      errorBox.innerText = data?.message || "Login failed";
    }
  } catch (err) {
    console.log(err);
    errorBox.innerText = "Server error";
  }
}

function setMode(mode) {
  localStorage.setItem("mode", mode);
  console.log("Mode changed:", mode);
}