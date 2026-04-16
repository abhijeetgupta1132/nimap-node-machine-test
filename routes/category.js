const express = require("express");
const router = express.Router();
const db = require("../db");

// Show all categories
router.get("/", (req, res) => {
  db.query("SELECT * FROM categories", (err, results) => {
    res.render("category/index", { categories: results });
  });
});

// Show add category page
router.get("/add", (req, res) => {
  res.render("category/add");
});

// Add new category
router.post("/add", (req, res) => {
  const name = req.body.name;
  db.query("INSERT INTO categories (name) VALUES (?)", [name], (err) => {
    res.redirect("/category");
  });
});

// Show edit page
router.get("/edit/:id", (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM categories WHERE id = ?", [id], (err, results) => {
    res.render("category/edit", { category: results[0] });
  });
});

// Update category
router.post("/edit/:id", (req, res) => {
  const id = req.params.id;
  const name = req.body.name;
  db.query("UPDATE categories SET name = ? WHERE id = ?", [name, id], (err) => {
    res.redirect("/category");
  });
});

// Delete category
router.get("/delete/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM categories WHERE id = ?", [id], (err) => {
    res.redirect("/category");
  });
});

module.exports = router;
