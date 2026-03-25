const express = require("express");
const Cart = require("../models/Cart");
const protect = require("../middleware/authMiddleware");

const router = express.Router();


// Add product to cart
router.post("/add", protect, async (req, res) => {
  try {

    const { productId, quantity } = req.body;

    const cartItem = await Cart.create({
      user: req.user.id,
      product: productId,
      quantity
    });

    res.status(201).json(cartItem);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get user cart
router.get("/", protect, async (req, res) => {
  try {

    const cart = await Cart.find({ user: req.user.id })
      .populate("product");

    res.json(cart);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Remove item from cart
router.delete("/:id", protect, async (req, res) => {
  try {

    await Cart.findByIdAndDelete(req.params.id);

    res.json({ message: "Item removed from cart" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;