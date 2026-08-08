import { Link } from "react-router-dom";
import {
  FaHome,
  FaChartBar,
  FaMapMarkerAlt,
  FaHistory,
  FaPhoneAlt,
  FaInfoCircle,
  FaSignInAlt,
  FaSignOutAlt,
  FaTimes,
  FaUserShield,
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar({ isOpen, closeSidebar }) {
  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "active" : ""}`}
        onClick={closeSidebar}
      ></div>

      <div className={`sidebar ${isOpen ? "active" : ""}`}>
        <div className="sidebar-header">
          <h2>Emergency Safety System</h2>

          <FaTimes
            className="close-icon"
            onClick={closeSidebar}
          />
        </div>

        <nav>
          <Link to="/" onClick={closeSidebar}>
            <FaHome /> Home
          </Link>

          <Link to="/dashboard" onClick={closeSidebar}>
            <FaChartBar /> Dashboard
          </Link>

          <Link to="/safe-points" onClick={closeSidebar}>
            <FaMapMarkerAlt /> Safe Points
          </Link>

          <Link to="/alerts" onClick={closeSidebar}>
            <FaHistory /> Alert History
          </Link>

          <Link to="/contacts" onClick={closeSidebar}>
            <FaPhoneAlt /> Emergency Contacts
          </Link>

          {/* New Responders Page */}
          <Link to="/responders" onClick={closeSidebar}>
            <FaUserShield /> Responders
          </Link>

          <Link to="/about" onClick={closeSidebar}>
            <FaInfoCircle /> About
          </Link>

          <Link to="/login" onClick={closeSidebar}>
            <FaSignInAlt /> Login
          </Link>

          <hr />

          <Link to="/login" onClick={closeSidebar}>
            <FaSignOutAlt /> Logout
          </Link>
        </nav>
      </div>
    </>
  );
}

export default Sidebar;