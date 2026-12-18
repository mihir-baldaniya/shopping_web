const User = require("../models/User"); // user schema
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config() // for get PRIVATE_KEY

async function handleUserGetAll(req, resp) {
  try {
    let result = await User.find();

    if (result.length == 0) {
      return resp
        .status(200)
        .json({ status: true, message: "No Users Found!", data: [] });
    }

    return resp
      .status(200)
      .json({ status: true, message: "Users found!", data: result });
  } catch (error) {
    return resp
      .status(400)
      .json({ status: false, message: error.message, data: [] });
  }
}

async function handleUserGetSingle(req, resp) {
  try {
    const { id } = req.params;

    const result = await User.findById(id).select(
      "firstName lastName email gender -_id",
    );

    if (!result) {
      return resp
        .status(404)
        .json({ status: false, message: "User not found!", data: null });
    }

    return resp
      .status(200)
      .json({ status: true, message: "User found!", data: result });
  } catch (error) {
    return resp
      .status(400)
      .json({ status: false, message: error.message, data: null });
  }
}

async function handleUserInsert(req, resp) {
  try {
    const result = await User.create(req.body);

    if (result) {
      resp.status(201).json({ status: true, message: "User created" });
    } else {
      resp.status(201).json({ status: false, message: "Error" });
    }
  } catch (error) {
    resp.status(400).json({ status: false, message: error.message });
  }
}

async function handleUserDelete(req, resp) {
  try {
    let result = await User.findByIdAndDelete(req.params.id);

    if (!result) {
      return resp
        .status(404)
        .json({ status: false, message: "User not found" });
    }

    return resp.status(200).json({
      status: true,
      message: `This user was deleted -- ${result.firstName}`,
    });
  } catch (error) {
    return resp
      .status(400)
      .json({ status: false, message: error.message, data: [] });
  }
}

async function handleUserUpdate(req, resp) {
  try {
    let result = await User.findByIdAndUpdate(req.params.id, req.body);

    if (!result) {
      return resp.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    return resp.status(200).json({
      status: true,
      message: `User updated !! name : ${result.firstName}`,
      data: {
        firstName: result.firstName,
        lastName: result.lastName,
        email: result.email,
        gender: result.gender,
      },
    });
  } catch (error) {
    return resp.status(400).json({
      status: false,
      message: error.message,
    });
  }
}


async function handleRegister(req, resp) {
  try {

    let password = req.body.password;
    let hashPassword = await bcrypt.hash(password, 10);
    const data = { ...req.body, password: hashPassword }; // from all data, set password in hasPassword

    const result = await User.create(data);

    if (result) {
      resp.status(201).json({ status: true, message: "User Registered Successfully!" });
    } else {
      resp.status(201).json({ status: false, message: "Error" });
    }
  } catch (error) {
    resp.status(400).json({ status: false, message: error.message });
  }
}


async function handleLogin(req, resp) {
  try {

    let email = req.body.email;
    let password = req.body.password;

    let user = await User.findOne({ "email": email });

    if (!user) {
      resp.status(404).json({ "status": false, "message": "Email not match" });
    }
    else {
      let isPasswordMatch = await bcrypt.compare(password, user.password); // enter password === database password
      if (!isPasswordMatch) {
        resp.status(401).json({ "status": false, "message": "Password not match" });
      }
      else {

        var token = await jwt.sign( // JWT
          {
            "id": user._id,
            "firstName": user.firstName,
            "lastName": user.lastName,
            "email": user.email,   
          },  
          process.env.PRIVATE_KEY,  
          {
            expiresIn: '1h'
          }
        );

        resp.status(200).json({ "status": true, "message": "Login Successful!", "token": token });
      }
    }

  } catch (error) {
    resp.status(400).json({ status: false, message: error.message });
  }
}
async function handleMyProfile(req, resp) {

  
  try {
    const id = resp.user.id;

    const result = await User.findById(id).select(
      "firstName lastName email gender -_id",
    );

    if (!result) {
      return resp
        .status(404)
        .json({ status: false, message: "User not found!", data: null });
    }

    return resp
      .status(200)
      .json({ status: true, message: "User found!", data: result });
  } catch (error) {
    return resp
      .status(400)
      .json({ status: false, message: error.message, data: null });
  }
}

module.exports = {
  handleUserGetAll,
  handleUserInsert,
  handleUserDelete,
  handleUserUpdate,
  handleUserGetSingle,
  handleRegister, 
  handleLogin,
  handleMyProfile
};
