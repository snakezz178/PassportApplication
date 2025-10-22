const mongoose = require("mongoose");

const passportApplicationSchema = new mongoose.Schema(
  {
    user_id: { type: String, required: true },
    full_name: { type: String, required: true },
    dob: { type: Date, required: true },
    gender: { type: String, required: true },
    nationality: { type: String, required: true },
    current_address: { type: String, required: true },
    permanent_address: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    aadhaar: { type: String },
    birth_certificate: { type: String },
    passport_type: { type: String, enum: ["Normal", "Tatkal", "Official"], required: true },
    place_of_birth: { type: String, required: true },
    application_id: { type: String, unique: true, required: true },
    verification_status: { 
      type: String, 
      enum: ["Pending", "Approved", "Rejected"], 
      default: "Pending" 
    }
  },
  { timestamps: true }
);

// 🔹 Specify the exact collection name
module.exports = mongoose.model(
  "PassportApplication",         // model name
  passportApplicationSchema,     // schema
  "passport_applications"        // existing collection name
);
