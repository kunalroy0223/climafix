import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import Logo from "../assets/images/nov.png";
import "../styles/navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSummitOpen, setIsSummitOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const [isMobileSummitOpen, setIsMobileSummitOpen] = useState(false);
  const [isMobileResourcesOpen, setIsMobileResourcesOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Close sidebar and mobile dropdowns on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
        setIsMobileSummitOpen(false);
        setIsMobileResourcesOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <a href="/" className="logo">
          <img src={Logo} alt="CLIMAFIX" />
        </a>

        {/* Desktop Nav */}
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="#about">About</a></li>

          {/* Summit Dropdown */}
          <li
            className="dropdown"
            onMouseEnter={() => setIsSummitOpen(true)}
            onMouseLeave={() => setIsSummitOpen(false)}
          >
            <div className="drop-btn">
              Summit <span className="new-badge">NEW</span>
              <FiChevronDown style={{ marginLeft: "0.1rem" }} />
            </div>
            {isSummitOpen && (
              <ul className="dropdown-menu">
                <li>Summit 2025</li>
                <li>Past Summits</li>
                <li>Summit Highlights</li>
              </ul>
            )}
          </li>

          <li><a href="#initiatives">Initiatives</a></li>

          {/* Resources Dropdown */}
          <li
            className="dropdown"
            onMouseEnter={() => setIsResourcesOpen(true)}
            onMouseLeave={() => setIsResourcesOpen(false)}
          >
            <div className="drop-btn">
              Resources <FiChevronDown style={{ marginLeft: "0.1rem" }} />
            </div>
            {isResourcesOpen && (
              <ul className="dropdown-menu">
                <li>Reports</li>
                <li>Blog</li>
                <li>Videos</li>
              </ul>
            )}
          </li>

          <li><a href="#contact">Contact</a></li>
          <li><a href="#join" className="cta-btn">Join the Summit</a></li>
        </ul>

        {/* Hamburger */}
        <div className="hamburger" onClick={toggleMenu}>
          {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </div>
      </div>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${isMenuOpen ? "open" : ""}`}>
        <ul>
          <li><a href="/" onClick={toggleMenu}>Home</a></li>
          <li><a href="#about" onClick={toggleMenu}>About</a></li>

          {/* Mobile Summit Dropdown */}
          <li>
            <div
              className={`mobile-dropdown-btn ${isMobileSummitOpen ? "active" : ""}`}
              onClick={() => setIsMobileSummitOpen(!isMobileSummitOpen)}
            >
              Summit <span className="new-badge">NEW</span>
              <FiChevronDown
                style={{
                  marginLeft: "0.1rem",
                  transform: isMobileSummitOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s ease"
                }}
              />
            </div>
            <ul className={`mobile-dropdown-menu ${isMobileSummitOpen ? "open" : ""}`}>
              <li><a href="#summit2025" onClick={toggleMenu}>Summit 2025</a></li>
              <li><a href="#pastSummits" onClick={toggleMenu}>Past Summits</a></li>
              <li><a href="#highlights" onClick={toggleMenu}>Summit Highlights</a></li>
            </ul>
          </li>

          <li><a href="#initiatives" onClick={toggleMenu}>Initiatives</a></li>

          {/* Mobile Resources Dropdown */}
          <li>
            <div
              className={`mobile-dropdown-btn ${isMobileResourcesOpen ? "active" : ""}`}
              onClick={() => setIsMobileResourcesOpen(!isMobileResourcesOpen)}
            >
              Resources
              <FiChevronDown
                style={{
                  marginLeft: "0.1rem",
                  transform: isMobileResourcesOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s ease"
                }}
              />
            </div>
            <ul className={`mobile-dropdown-menu ${isMobileResourcesOpen ? "open" : ""}`}>
              <li><a href="#reports" onClick={toggleMenu}>Reports</a></li>
              <li><a href="#blog" onClick={toggleMenu}>Blog</a></li>
              <li><a href="#videos" onClick={toggleMenu}>Videos</a></li>
            </ul>
          </li>

          <li><a href="#contact" onClick={toggleMenu}>Contact</a></li>
          <li>
            <a href="#join" className="cta-btn" onClick={toggleMenu}>
              Join the Summit
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
