# Nimap Infotech - Node JS Machine Test

## Project Overview

A web application built with Node.js, Express, EJS and MySQL that manages Categories and Products with full CRUD operations and server-side pagination.

## Tech Stack

- **Backend:** Node.js + Express.js
- **View Engine:** EJS
- **Database:** MySQL

## Features

- Category Master with CRUD operations
- Product Master with CRUD operations
- Product displays ProductId, ProductName, CategoryName, CategoryId
- Server-side pagination (10 records per page)

## Database Setup

1. Open MySQL Workbench
2. Create database:

```sql
CREATE DATABASE nimap_db;
USE nimap_db;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category_id INT,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
```

## Installation & Setup

1. Clone the repository
   git clone <your-repo-link>
2. Install dependencies
   npm install
3. Update database password in `db.js`

```javascript
password: "your_mysql_password";
```

4. Run the project
   node server.js
5. Open browser and go to
   http://localhost:3000

## Project Structure

nimap-project/
├── views/
│ ├── category/
│ │ ├── index.ejs
│ │ ├── add.ejs
│ │ └── edit.ejs
│ └── product/
│ ├── index.ejs
│ ├── add.ejs
│ └── edit.ejs
├── routes/
│ ├── category.js
│ └── product.js
├── db.js
├── server.js
└── package.json

## Developer

**Abhijeet Gupta**
