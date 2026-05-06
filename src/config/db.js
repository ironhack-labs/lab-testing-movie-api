require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  database:
    process.env.NODE_ENV === "test"
      ? process.env.DB_TEST_NAME
      : process.env.DB_NAME,
  user: process.env.DB_USER || "postgres",
  password: String(process.env.DB_PASSWORD || "postgres"),
});

pool.on("error", (err) => {
  console.error("Error inesperado en el pool de conexiones", err);
});

module.exports = pool;
