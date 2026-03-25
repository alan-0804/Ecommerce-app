const express = require("express");
const router = express.Router();

const User = require("../models/User");
const Order = require("../models/Order");

const protect = require("../middleware/authMiddleware");

// GET USER PROFILE
router.get("/profile", protect, async (req, res) => {

  try {

    const user = await User.findById(req.user.id).select("-password");

    const orders = await Order.find({ user: req.user.id });

    res.json({
      name: user.name,
      email: user.email,
      role: user.role,
      orders: orders
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

});

module.exports = router;