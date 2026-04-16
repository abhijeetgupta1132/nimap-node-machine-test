const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({ extended: true }));

const categoryRoutes = require("./routes/category");
const productRoutes = require("./routes/product");

app.use("/category", categoryRoutes);
app.use("/product", productRoutes);

app.get("/", (req, res) => {
  res.redirect("/category");
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
