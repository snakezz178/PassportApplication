import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import "../styles/Navbar.css";
import passportIllustration from "../assets/passport_illustration.png";

function Home() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchApplications(user.id);
    }
  }, [user]);

  const fetchApplications = async (userId) => {
    try {
      const response = await fetch(`/api/applications?userId=${userId}`);
      const data = await response.json();
      setApplications(data);
    } catch (error) {
      console.error("Error fetching applications:", error);
    }
  };

  if (!user) return null;

 return (
  <div className="home-hero">
    <div className="hero-content">
      <div className="hero-text">
        <h1>Digital Passport Verification System</h1>
        <p>
          Our system ensures secure, decentralized, and transparent verification of digital passports. 
          Apply easily and track your application in real-time.
        </p>
        <button onClick={() => navigate("/apply")} className="hero-btn">
          Apply Now →
        </button>
      </div>

      <div className="hero-image">
        <img src={passportIllustration} alt="Digital Passport Illustration" ></img>
      </div>
    </div>
  </div>
);
}

export default Home;