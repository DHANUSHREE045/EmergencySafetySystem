
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaShieldAlt, FaMoon, FaSun } from "react-icons/fa";

import { useTheme } from "../context/ThemeContext";

import Sidebar from "./Sidebar";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { darkMode, setDarkMode } = useTheme();

  return (
    <>
      <Sidebar
        isOpen={isOpen}
        closeSidebar={() => setIsOpen(false)}
      />

      <nav className="navbar">

        {/* Left */}
        <div className="nav-left">
          <FaBars
            className="menu-icon"
            onClick={() => setIsOpen(true)}
          />
        </div>

        {/* Center */}
        <div className="nav-center">
          <FaShieldAlt className="logo-icon" />
          <span>Emergency Safety System</span>
        </div>

        {/* Right */}
        <div className="nav-right">

          <button
  className="theme-btn"
  onClick={() => setDarkMode(!darkMode)}
>
  {darkMode ? <FaSun /> : <FaMoon />}
</button>

        </div>

      </nav>
    </>
  );
}

export default Navbar;