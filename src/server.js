const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.json());

let products = require('./products.json');

// GET /products
app.get('/products', (req, res) => {
  const { category } = req.query;
  if (category) {
    const filtered = products.filter(p => p.category === category);
    return res.json(filtered);
  }
  res.json(products);
});

// GET /products/:id
app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (product) return res.json(product);
  res.status(404).json({ error: 'Product not found' });
});

// POST /products (bonus)
app.post('/products', (req, res) => {
  const { name, category, price } = req.body;
  if (!name || !category || typeof price !== 'number') {
    return res.status(400).json({ error: 'Invalid product data' });
  }
  const newProduct = {
    id: products.length + 1,
    name,
    category,
    price
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
