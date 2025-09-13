// src/config/db.js
import mysql from "mysql2/promise";
import config from "./index.js";

const pool = mysql.createPool({
  host: config.db.host,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  port: config.db.port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const testConnection = async () => {
  try {
    const [rows] = await pool.query("SELECT 1 + 1 AS result");
    console.log("✅ DB connected:", rows[0].result);
  } catch (error) {
    console.error("❌ DB connection failed:", error.message);
  }
};

export default pool;
