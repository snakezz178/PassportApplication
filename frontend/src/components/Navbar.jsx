import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import '../styles/Navbar.css';


function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login"); // Redirect to login after logout
  };

  return (
    <nav className="navbar">
      <div>
        <Link to="/home" style={{ marginRight: "1rem", color: "white",fontWeight:"700" }}>Home</Link>
        <Link to="/apply" style={{ marginRight: "1rem", color: "white",fontWeight:"700"}}>Apply</Link>
        <Link to="/status" style={{ marginRight: "1rem", color: "white",fontWeight:"700" }}>Status</Link>
      </div>

      {user && (
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "red",
            color: "white",
            padding: "0.25rem 0.5rem",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginLeft:"auto",
            fontWeight:"700"
          }}
        >
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
