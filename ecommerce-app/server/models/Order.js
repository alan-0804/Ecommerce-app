const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  items: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },
      quantity: Number
    }
  ],

  totalPrice: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    enum: ["pending", "shipped", "delivered"],
    default: "pending"
  },

  shippingAddress: {
  name: String,
  phone: String,
  address: String,
  city: String,
  postalCode: String,
  country: String
},

paymentMethod: {
  type: String,
  default: "COD"
}

},
{ timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);