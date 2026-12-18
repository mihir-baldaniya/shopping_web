const express = require("express");
const { handleInquiryInsert } = require("../controllers/inquiry");

const route = express.Router();

// POST /inquiry - save a new inquiry
route.post("/", handleInquiryInsert);

module.exports = route;