const express = require("express");
const app = express();
app.use(express.json());
require("dotenv").config(); // .env
const cors = require("cors"); // for attach frontend
const path = require("path");

const dbConnect = require("./config/dbConnect"); // db import
// route
const pageRoute = require("./routes/page"); // for esj
const userRoute = require("./routes/user");
const productRoute = require("./routes/product");
const inquiryRoute = require("./routes/inquiry");
const paymentRoute = require("./routes/payment");

app.use(cors({ origin: process.env.FRONTEND_URL }));; // react link
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.set('view engine','ejs') // for ejs

// database connection
dbConnect()
  .then(() => console.log("Database Connected"))
  .catch((error) => console.log(error));

app.use("/", pageRoute);
app.use("/pay", paymentRoute);
app.use("/user", userRoute);
app.use("/product", productRoute);
app.use("/inquiry", inquiryRoute);

app.listen(process.env.PORT, () => {
  console.log("Server Started");
});