import React, { useState } from "react";
import { ethers } from "ethers";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/MetaMaskLogin.css";

import bgImage from "../assets/bg.jpeg";
import logo from "../assets/logo.jpeg";
import illustration from "../assets/blockchain_illustration.jpeg";

const MetaMaskLogin = () => {
  const [account, setAccount] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState(""); // ✅ New state for success message
  const navigate = useNavigate();
  const { login } = useAuth();

  const connectWallet = async () => {
    if (!window.ethereum) {
      setError("MetaMask not detected. Please install MetaMask.");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      const walletAddress = accounts[0];

      setAccount(walletAddress);
      setError("");
      setMessage("✅ Connected successfully!"); // ✅ Show success message

      // ✅ Save auth state
      login({ walletAddress });

      // ✅ Wait 1 second before navigating to home
      setTimeout(() => {
        navigate("/home");
      }, 1000);

      // ✅ Send wallet info to backend (won't block navigation)
      fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress }),
      }).catch((err) => console.error("Backend login failed:", err));

    } catch (err) {
      console.error(err);
      setError("Connection failed. Please try again.");
      setMessage(""); // clear success message if error occurs
    }
  };

  return (
    <div
      className="login-page"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="login-container">
        <img src={logo} alt="Logo" className="logo" />
        <h2>Digital Passport Login</h2>

        {account ? (
          <p className="success-text">{message || `✅ Connected`}</p>
        ) : (
          <button onClick={connectWallet} className="connect-button">
            Connect MetaMask
          </button>
        )}

        {error && <p className="error-text">{error}</p>}
      </div>

      <div className="illustration-container">
        <img
          src={illustration}
          alt="Blockchain Illustration"
          className="illustration"
        />
      </div>
    </div>
  );
};

export default MetaMaskLogin;
