import mysql from "mysql2";
let con;

export function connectDB() {
  con = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });
console.log("DB USER CHECK:", process.env.DB_USER);
con.connect((err) => {
  if (err) {
    console.log("DB CONNECTION ERROR:", err);
  } else {
    console.log("DB Connected ✅");
  }
});
}
// export default con;

export default function getDB() {
  if (!con) {
    throw new Error("DB not connected yet ❌");
  }
  return con;
}