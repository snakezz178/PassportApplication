// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { ethers } from "ethers";
import jwt from "jsonwebtoken";
import passportRouter from "./routes/passport.js"; // Adjust path if needed

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- Temporary in-memory nonce store (use DB in production) ---
const nonces = {}; // { address: nonce }

// --- Step 1: Get nonce for wallet address ---
app.get("/api/metamask/nonce/:address", (req, res) => {
  const { address } = req.params;
  const nonce = Math.floor(Math.random() * 1000000).toString();
  nonces[address.toLowerCase()] = nonce;
  res.json({ nonce });
});

// --- Step 2: Verify signed message from MetaMask ---
app.post("/api/metamask/verify", async (req, res) => {
  try {
    const { address, signature } = req.body;
    const storedNonce = nonces[address.toLowerCase()];
    if (!storedNonce) return res.status(400).json({ error: "Nonce not found" });

    const recoveredAddress = ethers.verifyMessage(storedNonce, signature);

    if (recoveredAddress.toLowerCase() !== address.toLowerCase()) {
      return res.status(401).json({ error: "Signature verification failed" });
    }

    // --- Success: issue JWT token ---
    const token = jwt.sign({ address }, process.env.JWT_SECRET, { expiresIn: "1h" });

    delete nonces[address.toLowerCase()]; // Clear nonce after verification
    res.json({ message: "✅ MetaMask login successful", token });
  } catch (error) {
    console.error("MetaMask login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// --- Passport routes: encrypt + upload to local IPFS ---
// Important: inside passport.js, make sure you're importing the IPFS version
// of encryptAndUpload, e.g.:
// import { encryptAndUpload } from "../encrypt-ipfs.js";
app.use("/api/passport", passportRouter);

// --- Default route ---
app.get("/", (req, res) =>
  res.send("✅ Backend running — MetaMask Login & Passport IPFS Ready 🚀")
);

// --- Start server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
