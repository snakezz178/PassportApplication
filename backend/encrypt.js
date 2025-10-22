// encrypt_ipfs.js
import crypto from "crypto";
import { create } from "ipfs-http-client";

// Connect to local IPFS daemon
const ipfs = create({ url: "http://127.0.0.1:5001/api/v0" });

/**
 * Encrypts passport data and optional files, then uploads to local IPFS.
 * @param {Object} data - Passport details JSON
 * @param {string} password - Encryption password
 * @param {Object} files - Optional files { filename: Buffer }
 * @returns {Object} - { cid, iv, algorithm }
 */
export async function encryptAndUpload(data, password, files = {}) {
  try {
    if (!password) throw new Error("Encryption password is required");

    // Step 1: Encrypt JSON + files
    const algorithm = "aes-256-cbc";
    const iv = crypto.randomBytes(16);
    const key = crypto.createHash("sha256").update(password).digest();

    // Convert files to base64 for embedding inside JSON
    const fileContents = {};
    for (const [name, buffer] of Object.entries(files)) {
      if (buffer) fileContents[name] = buffer.toString("base64");
    }

    const fullData = { ...data, files: fileContents };
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(JSON.stringify(fullData), "utf8", "base64");
    encrypted += cipher.final("base64");

    const encryptedPayload = {
      iv: iv.toString("base64"),
      algorithm,
      encryptedData: encrypted,
    };

    // Step 2: Upload encrypted JSON directly to IPFS
    const result = await ipfs.add(JSON.stringify(encryptedPayload));
    const cid = result.cid.toString();

    // Step 3: Optional – copy to MFS so it appears in WebUI
    await ipfs.files.cp(`/ipfs/${cid}`, `/encrypted_passport_${Date.now()}.json`);

    console.log("✅ Encrypted passport uploaded:", cid);
    return { cid, iv: encryptedPayload.iv, algorithm };
  } catch (err) {
    console.error("❌ Encryption/Upload failed:", err.message);
    throw err;
  }
}
