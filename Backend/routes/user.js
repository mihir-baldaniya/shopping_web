const express = require("express");
const route = express.Router();
const verifyToken = require('../middleware/verifyToken');
const {
  handleUserGetAll,
  handleUserInsert,
  handleUserDelete,
  handleUserUpdate,
  handleUserGetSingle,
  handleRegister,
  handleLogin,
  handleMyProfile
} = require("../controllers/user");
// POST - Create User
route.post("/", handleUserInsert);
// GET - All Users
route.get("/", handleUserGetAll);
// DELETE - User
route.delete("/:id", handleUserDelete);
// PUT - Update User
route.put("/:id", handleUserUpdate);
// GET - Single User
route.get("/:id", handleUserGetSingle);

route.post("/register", handleRegister);

route.post("/login", handleLogin);

route.post("/myprofile",verifyToken, handleMyProfile);

module.exports = route;
