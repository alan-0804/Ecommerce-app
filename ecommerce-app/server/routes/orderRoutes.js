const express = require("express");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();


// Create Order from Cart
router.post("/", protect, async (req, res) => {
  try {

    const cartItems = await Cart.find({ user: req.user.id }).populate("product");

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const orderItems = cartItems.map(item => ({
      product: item.product._id,
      quantity: item.quantity
    }));

    const totalPrice = cartItems.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      totalPrice
    });

    await Cart.deleteMany({ user: req.user.id });

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get logged-in user's orders
router.get("/myorders", protect, async (req, res) => {
  try {

    const orders = await Order.find({ user: req.user.id })
      .populate("items.product");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Admin: Get all orders
router.get("/", protect, adminOnly, async (req, res) => {
  try {

    const orders = await Order.find()
      .populate("user")
      .populate("items.product");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Admin: Update order status
router.put("/:id/status", protect, adminOnly, async (req, res) => {
  try {

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = req.body.status || order.status;

    const updatedOrder = await order.save();

    res.json(updatedOrder);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;