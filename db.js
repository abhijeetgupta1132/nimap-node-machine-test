// db.js - This file connects our app to MySQL database

const mysql = require("mysql2");

// Create connection
const db = mysql.createConnection({
  host: "localhost", // your computer
  user: "root", // MySQL username
  password: "root123", // your MySQL password
  database: "nimap_db", // database we just created
});

// Connect to database
db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Database connected successfully!");
  }
});

module.exports = db;
