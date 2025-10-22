import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function PhoneLogin() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    setError("");
    if (!phone) {
      setError("Please enter your phone number");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to send OTP");
        return;
      }

      setIsOtpSent(true);
      alert("OTP sent to your phone!");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleVerifyOtp = async () => {
    setError("");
    if (!otp) {
      setError("Please enter the OTP");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, otp }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "OTP verification failed");
        return;
      }

      localStorage.setItem("token", data.token);
      navigate("/home");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4 text-center">Phone Login</h2>

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        {!isOtpSent ? (
          <>
            <div className="flex items-center mb-3">
              <label className="w-24">Phone</label>
              <input
                type="tel"
                placeholder="Enter your phone"
                className="flex-1 border p-2 rounded"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <button
              type="button"
              onClick={handleSendOtp}
              className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
            >
              Send OTP
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center mb-3">
              <label className="w-24">OTP</label>
              <input
                type="text"
                placeholder="Enter OTP"
                className="flex-1 border p-2 rounded"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </div>
            <button
              type="button"
              onClick={handleVerifyOtp}
              className="w-full bg-green-500 text-white p-2 rounded hover:bg-green-600"
            >
              Verify OTP & Login
            </button>
          </>
        )}

        <p className="text-sm text-center mt-3">
          Back to{" "}
          <Link to="/login" className="text-blue-500 underline">
            Email Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default PhoneLogin;
