const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadImage");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// public routes
router.get("/", getProducts);
router.get("/:id", getProduct);

// admin routes
router.post("/", protect, adminOnly, upload.single("image"), createProduct);
router.put("/:id", protect, adminOnly, upload.single("image"), updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
