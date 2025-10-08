import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import "../styles/Dashboard.css";  


const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.warn("Logout failed:", err);
    } finally {
      navigate("/");
    }
  };

  return (
  <>
  <div className="dashboard-container">

      <h2>Welcome, {user?.username ?? "Guest"}!</h2>
    
      <div className="dashboard-buttons">
        <button type="button" aria-label="View students" className="view-students" onClick={() => navigate("/students")}>View Students</button>
        <button type="button" aria-label="Logout" className="logout" onClick={handleLogout}>Logout</button>
      </div>

    </div>
    <Footer />
    </>
  );
};

export default Dashboard;
