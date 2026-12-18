const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// Database connection
mongoose
  .connect("mongodb://localhost:27017/mydatabase")
  .then(() => console.log("Database connected"))
  .catch((error) => console.log(error));

// Schema 
const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [8, "Password must be at least 8 characters"],
      maxlength: [50, "Password is too long"],
      select: false, // never returned in queries
    },
    gender: {
      type: String,
      required: true,
      enum: ["male", "female", "other"],
      lowercase: true,
      trim: true,
    },
  },
  { timestamps: true },
);

const User = mongoose.model("users", userSchema);

// Create user
app.post("/", async (req, resp) => {
  try {
    await User.create(req.body);
    return resp.status(201).json({ status: true, message: "User created" });
  } catch (error) {
    return resp.status(400).json({ status: false, message: error.message });
  }
});

// Get all users
app.get("/", async (req, resp) => {
  try {
    const result = await User.find();

    if (result.length === 0) {
      return resp
        .status(200)
        .json({ status: true, message: "No users found!", data: [] });
    }

    return resp
      .status(200)
      .json({ status: true, message: "Users found!", data: result });
  } catch (error) {
    return resp
      .status(400)
      .json({ status: false, message: error.message, data: [] });
  }
});

// Get single user
app.get("/:id", async (req, resp) => {
  try {
    const result = await User.findById(req.params.id).select(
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
});

// Update user
app.put("/:id", async (req, resp) => {
  try {
    const result = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!result) {
      return resp
        .status(404)
        .json({ status: false, message: "User not found" });
    }

    return resp.status(200).json({
      status: true,
      message: "User updated",
      data: {
        firstName: result.firstName,
        lastName: result.lastName,
        email: result.email,
        gender: result.gender,
      },
    });
  } catch (error) {
    return resp.status(400).json({ status: false, message: error.message });
  }
});

// Delete user
app.delete("/:id", async (req, resp) => {
  try {
    const result = await User.findByIdAndDelete(req.params.id);

    if (!result) {
      return resp
        .status(404)
        .json({ status: false, message: "User not found" });
    }

    return resp.status(200).json({ status: true, message: "User deleted" });
  } catch (error) {
    return resp.status(400).json({ status: false, message: error.message });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));