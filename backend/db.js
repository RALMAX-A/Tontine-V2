const mysql = require("mysql2/promise");

for (const name of ["DB_HOST", "DB_USER", "DB_NAME"]) {
  if (!process.env[name]) {
    throw new Error(`La variable ${name} doit être définie dans backend/.env`);
  }
}

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: "utf8mb4",
});

module.exports = { db };
