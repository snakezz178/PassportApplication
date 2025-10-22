import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "../styles/ApplyPassport.css";
import { useNavigate } from "react-router-dom";

function ApplyPassport() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    user_id: user?._id || "",
    full_name: "",
    dob: "",
    gender: "",
    nationality: "",
    current_address: "",
    permanent_address: "",
    phone: "",
    email: user?.email || "",
    aadhaar: "",
    birth_certificate: "",
    passport_type: "Normal",
    place_of_birth: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Simple file upload handler
  const handleFileUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);

    // simulate small delay
    setTimeout(() => {
      setFormData((prev) => ({
        ...prev,
        [type]: file.name, // just store the filename
      }));
      setLoading(false);
      alert(`✅ ${type === "aadhaar" ? "Aadhaar" : "Birth Certificate"} uploaded successfully!`);
    }, 500);
  };
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // Prepare form data (multipart/form-data)
    const formDataToSend = new FormData();
    for (const key in formData) {
      if (formData[key]) {
        formDataToSend.append(key, formData[key]);
      }
    }

    // Add required password field for backend encryption
    formDataToSend.append("password", "myStrongPassword123"); // 🔑 you can make this dynamic later

    // ✅ Send to your backend
    const response = await fetch("http://localhost:5000/api/passport/apply", {
      method: "POST",
      body: formDataToSend,
    });

    const data = await response.json();
    console.log("Backend response:", data);

    if (response.ok) {
      alert("✅ Application Submitted Successfully!");
      navigate("/status");
    } else {
      alert(`❌ Failed: ${data.error || "Something went wrong"}`);
    }
  } catch (error) {
    console.error("❌ Error connecting to backend:", error);
    alert("⚠️ Couldn't connect to the server. Please try again later.");
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="apply-passport-container">
      <h1>PASSPORT APPLICATION</h1>

      <div className="passport-form-box">
        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="form-group">
            <label className="form-label">Name :</label>
            <div className="form-input-control">
              <input
                name="full_name"
                type="text"
                value={formData.full_name}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Date of Birth */}
          <div className="form-group">
            <label className="form-label">Date of Birth :</label>
            <div className="form-input-control">
              <input
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Gender */}
          <div className="form-group">
            <label className="form-label">Gender :</label>
            <div className="form-input-control">
              <input
                name="gender"
                type="text"
                value={formData.gender}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Nationality */}
          <div className="form-group">
            <label className="form-label">Nationality :</label>
            <div className="form-input-control">
              <input
                name="nationality"
                type="text"
                value={formData.nationality}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Current Address */}
          <div className="form-group">
            <label className="form-label">Current Address :</label>
            <div className="form-input-control">
              <input
                name="current_address"
                type="text"
                value={formData.current_address}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Permanent Address */}
          <div className="form-group">
            <label className="form-label">Permanent Address :</label>
            <div className="form-input-control">
              <input
                name="permanent_address"
                type="text"
                value={formData.permanent_address}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Phone */}
          <div className="form-group">
            <label className="form-label">Phone :</label>
            <div className="form-input-control">
              <input
                name="phone"
                type="text"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-group">
            <label className="form-label">Email :</label>
            <div className="form-input-control">
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Aadhaar Upload */}
          <div className="form-group">
            <label className="form-label">Upload Aadhaar :</label>
            <div className="form-input-control">
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => handleFileUpload(e, "aadhaar")}
              />
              {loading && <p>Uploading Aadhaar...</p>}
              {!loading && formData.aadhaar && (
                <p className="extracted-text">✅ Uploaded: {formData.aadhaar}</p>
              )}
            </div>
          </div>

          {/* Birth Certificate Upload */}
          <div className="form-group">
            <label className="form-label">Upload Birth Certificate :</label>
            <div className="form-input-control">
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => handleFileUpload(e, "birth_certificate")}
              />
              {loading && <p>Uploading Birth Certificate...</p>}
              {!loading && formData.birth_certificate && (
                <p className="extracted-text">✅ Uploaded: {formData.birth_certificate}</p>
              )}
            </div>
          </div>

          {/* Passport Type */}
          <div className="form-group">
            <label className="form-label">Type of Passport :</label>
            <div className="form-input-control">
              <select
                name="passport_type"
                value={formData.passport_type}
                onChange={handleChange}
              >
                <option value="Normal">Normal</option>
                <option value="Tatkal">Tatkal</option>
                <option value="Official">Official</option>
              </select>
            </div>
          </div>

          {/* Place of Birth */}
          <div className="form-group">
            <label className="form-label">Place of Birth :</label>
            <div className="form-input-control">
              <input
                name="place_of_birth"
                type="text"
                value={formData.place_of_birth}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Submit */}
          <button type="submit" className="submit-button" disabled={loading}>
            {loading ? "Processing..." : "SUBMIT APPLICATION"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ApplyPassport;
