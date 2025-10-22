// passport.js
import express from "express";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";
import { encryptAndUpload } from "../encrypt.js"; // Local IPFS version

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() }); // store uploaded files in memory
const id = uuidv4();
console.log(id);

// Endpoint to submit passport application
router.post(
  "/apply",
  upload.fields([
    { name: "aadhaar", maxCount: 1 },
    { name: "birth_certificate", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const {
        full_name,
        dob,
        gender,
        nationality,
        current_address,
        permanent_address,
        phone,
        email,
        passport_type,
        place_of_birth,
        password,
        verification_status,
      } = req.body;

      if (!password) {
        return res.status(400).json({ error: "Password is required for encryption." });
      }

      // Step 1: Generate unique application ID
      const application_id = "APP-" + uuidv4();

      // Step 2: Prepare passport data (excluding files)
      const passportData = {
        application_id,
        full_name,
        dob,
        gender,
        nationality,
        current_address,
        permanent_address,
        phone,
        email,
        passport_type,
        place_of_birth,
        verification_status: verification_status || "Pending",
        submitted_at: new Date().toISOString(),
      };

      // Step 3: Collect uploaded files
      const files = {
        aadhaar: req.files?.aadhaar?.[0]?.buffer,
        birth_certificate: req.files?.birth_certificate?.[0]?.buffer,
      };

      // Step 4: Encrypt JSON + files and upload to local IPFS
      const uploadResult = await encryptAndUpload(passportData, password, files);

      // Step 5: Respond with IPFS CID and encryption details
      res.status(201).json({
        message: "✅ Passport data + files encrypted and uploaded to IPFS successfully.",
        ipfs_cid: uploadResult.cid,
        encryption_details: { iv: uploadResult.iv, algorithm: uploadResult.algorithm },
        application_id,
        verification_status: passportData.verification_status,
      });
    } catch (err) {
      console.error("❌ Error processing passport upload:", err.message);
      res.status(500).json({ error: "Failed to encrypt and upload passport data." });
    }
  }
);

export default router;
