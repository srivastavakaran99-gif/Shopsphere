import dotenv from "dotenv";
dotenv.config();

import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";

const app = express();

// 🔥 FIRST DB connect
connectDB();

// ❗ THEN routes import (IMPORTANT)
import signupRouter from "./signup1.js";
import loginRouter from "./login1.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// static
app.use(express.static(path.join(__dirname, "../Frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../Frontend/UniqueCollection/Index.html"));
});
app.use("/signup",signupRouter)
app.use("/login",loginRouter)

//---For debuging u can use this
// console.log("FULL ENV:", process.env);
// console.log("env",process.env.DB_USER);
// console.log("env",process.env.JWT_SECRET);
// console.log("DB PASS:", process.env.DB_PASSWORD);
// console.log("ENV FILE PATH CHECK");
// console.log(process.cwd());
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}...`);
});
