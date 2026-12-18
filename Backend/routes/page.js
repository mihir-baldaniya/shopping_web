const express = require("express");
const route = express.Router();
const User = require("../models/User");

route.get("/", async (req,resp)=>{
  let users = await User.find();
  resp.render("home",{users})
})
route.get("/about",(req,resp)=>{
  resp.render("about")
})
module.exports = route;