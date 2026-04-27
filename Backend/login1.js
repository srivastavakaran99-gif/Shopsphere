
import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
// import mysql from "mysql2";
import getDB from "./config/db.js";
const router = express.Router();

// ================= LOGIN =================
router.post("/", (req, res) => {
  console.log("Login route hit 🔥");
  const con = getDB();  
  const { email, password } = req.body;

  // validation
  if (!email || !password) {
    return res.json({
      success: false,
      message: "Email & Password required",
    });
  }

  const emailLower = email.toLowerCase();

  const sql = "SELECT * FROM users WHERE email = ?";

  con.query(sql, [emailLower], async (err, result) => {

    if (err) {
      console.log("DB ERROR:", err);
      return res.json({
        success: false,
        message: "Server error",
      });
    }

    if (result.length === 0) {
      return res.json({
        success: false,
        message: "User not found ❌",
      });
    }

    const user = result[0];

    // password check
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.json({
        success: false,
        message: "Wrong password ❌",
      });
    }

    const token = jwt.sign(
  {
    id: user.id,
    email: user.email,
  },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

    // success
    res.json({
      success: true,
      message: "Login success ✅",
      token: token,
        user: {
    id: user.id,
    name: user.name,
    email: user.email
  }
    });
  });
});

export default router;