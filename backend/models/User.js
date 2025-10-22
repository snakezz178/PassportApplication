// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    full_name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    password: { type: String, required: true }, // store hashed password
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema,"users");
