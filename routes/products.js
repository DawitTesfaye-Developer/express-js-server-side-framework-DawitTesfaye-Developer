const express = require("express");
const router = express.Router();
const { getAll, getById, create, update, deleteProduct, getStats } = require("../models/product");
const auth = require("../middleware/auth");
const validateProduct = require("../middleware/validation");
const { NotFoundError } = require("../utils/error");

// ===============================
// RESTful Routes
// ===============================

// GET /api/products — List all products with filtering, pagination, search
router.get("/", (req, res) => {
  const result = getAll(req.query);
  res.json({
    total: result.total,
    page: result.page,
    limit: result.limit,
    data: result.products,
  });
});

// GET /api/products/:id — Get a specific product
router.get("/:id", (req, res, next) => {
  const product = getById(req.params.id);
  if (!product) return next(new NotFoundError("Product not found"));
  res.json(product);
});

// POST /api/products — Create a new product
router.post("/", auth, validateProduct, (req, res) => {
  const newProduct = create(req.body);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id — Update an existing product
router.put("/:id", auth, validateProduct, (req, res, next) => {
  const updatedProduct = update(req.params.id, req.body);
  if (!updatedProduct) return next(new NotFoundError("Product not found"));
  res.json(updatedProduct);
});

// DELETE /api/products/:id — Delete a product
router.delete("/:id", auth, (req, res, next) => {
  const success = deleteProduct(req.params.id);
  if (!success) return next(new NotFoundError("Product not found"));
  res.json({ message: "Product deleted successfully" });
});

  
// GET /api/products/stats — Product statistics
router.get("/stats/count-by-category", (req, res) => {
  const stats = getStats();
  res.json(stats);
});

module.exports = router;
