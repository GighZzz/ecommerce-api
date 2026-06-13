const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateSpecifications,
  searchProducts
} = require("../controllers/productController");
const { protect, adminOnly } = require("../middleware/auth");

router.get("/search", searchProducts);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", protect, adminOnly, createProduct);
router.patch("/:id/specifications", protect, adminOnly, updateSpecifications);

module.exports = router;
