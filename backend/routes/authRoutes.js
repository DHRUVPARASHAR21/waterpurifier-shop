const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/register", register);
router.post("/login", login);

// Example protected route
router.get("/profile", protect, (req, res) => {
  res.json({ message: "This is a protected profile route", user: req.user });
});

module.exports = router;
