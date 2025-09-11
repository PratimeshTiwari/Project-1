import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

import mysql from 'mysql2/promise';

export const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "root",
    database: "productdb",
    port: "3306"
});




pool.getConnection((err, connection) => {
console.log('DB_HOST:', process.env.DB_HOST);
console.log('DB_USER:', process.env.DB_USER);
console.log('DB_PASSWORD:', process.env.DB_PASSWORD);
console.log('DB_NAME:', process.env.DB_NAME);
console.log('DB_PORT:', process.env.DB_PORT);
  if (err) {
    console.error("Failed to connect to the database:", err);
    return;
  }
  connection.ping((error) => {
    if (error) {
      console.error("Ping failed:", error);
    } else {
      console.log("Database Connection Successful");
    }
    connection.release();
  });
});

