const express = require("express");
const route = express.Router();
const {
  handlePayment,
  verifyPayment
} = require("../controllers/payment");
// POST - Create User
route.post("/createOrder", handlePayment);
route.post("/verifyPayment", verifyPayment);

module.exports = route;