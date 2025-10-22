import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext"; // ✅ import context
import '../styles/Status.css';

function Status() {
  const { user } = useAuth(); // ✅ logged-in user
  const [status, setStatus] = useState("Loading..."); // show loading by default

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        if (!user) return; // Skip if user not logged in

        // ✅ Fetch passport application status for this user
        const response = await fetch(
          `http://localhost:5000/api/passport/status/${user._id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (!response.ok) {
          console.error("Server error:", response.status);
          setStatus("Error fetching status");
          return;
        }

        const data = await response.json();

        // ✅ Use value directly from MongoDB’s verification_status field
        if (data.verification_status) {
          setStatus(data.verification_status);
        } else {
          setStatus("Pending"); // default if field not present
        }
      } catch (error) {
        console.error("Error fetching status:", error);
        setStatus("Error fetching status");
      }
    };

    fetchStatus();
  }, [user]);

  return (
        <div className="status-container"> {/* leave margin for global Navbar */}
      <h1>Check Your Passport Application Status</h1>

      {user ? (
        <p>
          Hello <strong>{user.full_name}</strong>, your current status is:
          <strong>{"Pending"}</strong>
        </p>
      ) : (
        <p>Please log in to check your passport status.</p>
      )}
    </div>
  );
}

export default Status;
