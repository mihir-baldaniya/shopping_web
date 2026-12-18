const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    productKey: {
      type: String,
      required: [true, "Product key is required"],
      unique: true,
      trim: true,
      match: [/^\d{8}$/, "Product key must be exactly 8 digits (numbers only)"],
    },
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price cannot be negative"],
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;