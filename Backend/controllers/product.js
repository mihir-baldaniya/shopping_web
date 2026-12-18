const mongoose = require("mongoose");
const express = require("express");
const Product = require("../models/Product"); // product schema

// const Product = require("../models/product.model");

// get all data
async function handleProductGetAll(req, resp) {
  try {
    const result = await Product.find();

    if (result.length === 0) {
      return resp
        .status(200)
        .json({ status: true, message: "No products found!", data: [] });
    }

    return resp
      .status(200)
      .json({ status: true, message: "Products found!", data: result });
  } catch (error) {
    return resp
      .status(500)
      .json({ status: false, message: "Failed to fetch products.", data: [] });
  }
}
// add data with multer
async function handleProductInsert(req, resp) {
  try {
    if (!req.file) {
      return resp
        .status(400)
        .json({ status: false, message: "Product image is required" });
    }

    const exists = await Product.findOne({ productKey: req.body.productKey });

    if (exists) {
      return resp
        .status(409)
        .json({
          status: false,
          message: "Product already exists change the Product key.",
        });
    }

    const result = await Product.create({
      productKey: req.body.productKey,
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      imageUrl: `/uploads/${req.file.filename}`,
      isActive: req.body.isActive,
    });

    return resp.status(201).json({
      status: true,
      message: "Product created",
      data: result,
    });
  } catch (error) {
    return resp.status(400).json({ status: false, message: error.message });
  }
}
// delete data
async function handleProductDelete(req, resp) {
  try {
    let result = await Product.findOneAndDelete({
      productKey: req.params.productKey,
    });

    if (!result) {
      return resp
        .status(404)
        .json({ status: false, message: "Product not found" });
    }

    return resp.status(200).json({
      status: true,
      message: `This product was deleted -- ${result.name}`,
    });
  } catch (error) {
    return resp
      .status(400)
      .json({ status: false, message: error.message, data: [] });
  }
}
// update data
async function handleProductUpdate(req, resp) {
  try {
    const allowedFields = [
      "name",
      "description",
      "price",
      "category",
      "imageUrl",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.hasOwn(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (req.file) {
      updates.imageUrl = `/uploads/${req.file.filename}`;
    }

    if (Object.keys(updates).length === 0) {
      return resp.status(400).json({
        status: false,
        message: "Provide at least one product field to update",
      });
    }

    const result = await Product.findOneAndUpdate(
      { productKey: req.params.productKey },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!result) {
      return resp.status(404).json({
        status: false,
        message: "Product not found",
      });
    }

    return resp.status(200).json({
      status: true,
      message: `Product updated successfully — ${result.name}`,
      data: result,
    });
  } catch (error) {
    return resp.status(400).json({
      status: false,
      message: error.message,
    });
  }
}
module.exports = {
  handleProductGetAll,
  handleProductDelete,
  handleProductUpdate,
  handleProductInsert,
};
