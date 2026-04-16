const express = require("express");
const router = express.Router();
const db = require("../db");

// Show all products with pagination
router.get("/", (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = 10;
  const offset = (page - 1) * pageSize;

  db.query("SELECT COUNT(*) AS total FROM products", (err, countResult) => {
    const total = countResult[0].total;
    const totalPages = Math.ceil(total / pageSize);

    db.query(
      `
      SELECT products.id, products.name, 
      categories.name AS categoryName, categories.id AS categoryId 
      FROM products 
      JOIN categories ON products.category_id = categories.id
      LIMIT ? OFFSET ?`,
      [pageSize, offset],
      (err, results) => {
        res.render("product/index", {
          products: results,
          currentPage: page,
          totalPages: totalPages,
        });
      },
    );
  });
});

// Show add product page
router.get("/add", (req, res) => {
  db.query("SELECT * FROM categories", (err, categories) => {
    res.render("product/add", { categories: categories });
  });
});

// Add new product
router.post("/add", (req, res) => {
  const name = req.body.name;
  const category_id = req.body.category_id;
  db.query(
    "INSERT INTO products (name, category_id) VALUES (?, ?)",
    [name, category_id],
    (err) => {
      res.redirect("/product");
    },
  );
});

// Show edit page
router.get("/edit/:id", (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM products WHERE id = ?", [id], (err, results) => {
    db.query("SELECT * FROM categories", (err, categories) => {
      res.render("product/edit", {
        product: results[0],
        categories: categories,
      });
    });
  });
});

// Update product
router.post("/edit/:id", (req, res) => {
  const id = req.params.id;
  const name = req.body.name;
  const category_id = req.body.category_id;
  db.query(
    "UPDATE products SET name = ?, category_id = ? WHERE id = ?",
    [name, category_id, id],
    (err) => {
      res.redirect("/product");
    },
  );
});

// Delete product
router.get("/delete/:id", (req, res) => {
  const id = req.params.id;
  db.query("DELETE FROM products WHERE id = ?", [id], (err) => {
    res.redirect("/product");
  });
});

module.exports = router;
