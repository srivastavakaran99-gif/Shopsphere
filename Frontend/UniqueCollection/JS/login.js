const email = document.querySelector(".email");
const password = document.querySelector(".password");

console.log(email, password);

console.log("Signup JS loaded");
const btn = document.querySelector(".loginbtn");

const mode = localStorage.getItem("mode");
// const mode = JSON.parse(auth)
console.log("I", mode);

const errorBox = document.querySelector(".error");
btn.addEventListener("click", async () => {
  console.log("hello");
  const email1 = email.value.trim().toLowerCase();
  const password1 = password.value.trim();
    if (!email1 || !password1) {
      errorBox.innerText = "Email & password required";
      return;
    }
      if(!email1.includes("@")){
      return alert("email is incorrect -- add @")}
      else if(!email1.includes("gmail")){
         return alert(" Pls write gmail -- email is incorrect") 
      }
      else if(!email1.includes(".com")){
       return alert(" Pls write .com --email is incorrect") 
      }
  console.log("II",email1, password1);
if (mode === "login") {
  
  
    userData = { email: email1, password: password1 };
    console.log("III", userData);
    await login(userData); // 🔥 object pass
  } 
});


    
  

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
    if (!data.success) {
      alert(`${data.message}`)
      errorBox.innerText = data.message;
      return;
    }
    console.log("III", data);
    if (data?.token) {
       errorBox.innerText = ""
      if( localStorage.getItem("token")){
         localStorage.removeItem("token")
      }
      alert("Login successful ✅");
            localStorage.setItem("token", data.token);

      // 👇 optional but important
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "/UniqueCollection/index.html";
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
