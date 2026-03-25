const express = require("express");
console.log("Review routes loaded");
const Review = require("../models/Review");
const protect = require("../middleware/authMiddleware");

const router = express.Router();


// Add Review
router.post("/:productId", protect, async (req, res) => {
  try {

    const { rating, comment } = req.body;

    const review = await Review.create({
      user: req.user.id,
      product: req.params.productId,
      rating,
      comment
    });

    res.status(201).json(review);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// Get Reviews for Product
router.get("/:productId", async (req, res) => {
  try {

    const reviews = await Review.find({
      product: req.params.productId
    }).populate("user", "name");

    res.json(reviews);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;