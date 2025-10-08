// Footer.jsx
import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import Logo from "../assets/images/nov.png"; // import your logo
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Logo / Brand */}
        <div className="footer-brand">
          <img src={Logo} alt="CLIMAFIX Logo" />
        </div>

        {/* Navigation Links */}
        <nav className="footer-nav" aria-label="Footer Navigation">
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#summit">Summit</a></li>
            <li><a href="#initiatives">Initiatives</a></li>
            <li><a href="#insights">Insights</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        {/* Social Media */}
        <div className="footer-social">
          <a href="#" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-newsletter">
          <form>
            <input
              type="email"
              placeholder="Your email"
              aria-label="Email"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2025 CLIMAFIX. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
