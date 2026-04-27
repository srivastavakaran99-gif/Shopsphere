
console.log("Signup file loaded");
import express from "express";
// import mysql from "mysql2";
import bcrypt from "bcrypt";
import getDB from "./config/db.js";
const router = express.Router();

// ✅ Correct route
router.post("/", (req, res) => {
  console.log("Signup route hit");
  const con = getDB();
  const { name, email, password } = req.body;

  // validation
  if (!name || !email || !password) {
    return res.json({ message: "All fields required" });
  }

  const lowerEmail = email.toLowerCase();

  // check user exist
  const checkSql = "SELECT * FROM users WHERE email = ?";

  con.query(checkSql, [lowerEmail], (err, result) => {
      if (err) {
    console.log("DB ERROR (check user):", err); // 🔥 ADD THIS
    return res.status(500).json({ message: "Server error" });
  }

    if (result.length > 0) {
      return res.json({ message: "User already exists ❌" });
    }

    // hash password
    bcrypt.hash(password, 10, (err, hashedPassword) => {
      if (err) {
  console.log("DB ERROR (insert):", err); // 🔥 ADD THIS
  return res.status(500).json({ message: "Server error" });
}

      const insertSql =
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

      con.query(
        insertSql,
        [name, lowerEmail, hashedPassword],
        (err, result) => {
          if (err) return res.json({ message: "Server error" });

          // ✅ success response
          res.json({ success: true, message: "Signup successful" });
        },
      );
    });
  });
});

export default router;
