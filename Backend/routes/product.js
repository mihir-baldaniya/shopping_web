const express = require("express");
const multer = require("multer");
const {
  handleProductGetAll,
  handleProductDelete,
  handleProductUpdate,
  handleProductInsert,
} = require("../controllers/product");

const route = express.Router();

// multer configration
const fileStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const upload = multer({ storage: fileStorage }); // connect folder with multer

// GET - All Product
route.get("/", handleProductGetAll);

// POST - Create Product with Image
route.post("/", upload.single("image"), handleProductInsert);

// DELETE - Product
route.delete("/:productKey", handleProductDelete);

// PUT - Update Product
route.put("/:productKey", upload.single("image"), handleProductUpdate);
module.exports = route;
