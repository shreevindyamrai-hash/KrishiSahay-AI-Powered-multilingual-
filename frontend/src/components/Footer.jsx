```jsx
import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* Decorative top section */}
      <div className="footer-wave"></div>

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            <div className="footer-logo-icon">
              <FaLeaf />
            </div>

            <div>
              <h2>
                Krishi<span>Sahay</span>
              </h2>

              <p>
                AI-Powered Farming Assistant
              </p>
            </div>
          </Link>

          <p className="footer-description">
            Empowering farmers with intelligent agricultural
            guidance, crop disease detection, weather
            information, market prices and government schemes.
          </p>

          {/* Social media */}
          <div className="footer-social">

            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>

            <a href="#" aria-label="YouTube">
              <FaYoutube />
            </a>

          </div>

        </div>


        {/* Quick Links */}
        <div className="footer-column">

          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/features">Features</Link>
          <Link to="/contact">Contact</Link>

        </div>


        {/* Services */}
        <div className="footer-column">

          <h3>Our Services</h3>

          <Link to="/advice">AI Farming Advice</Link>
          <Link to="/disease">Disease Detection</Link>
          <Link to="/weather">Weather</Link>
          <Link to="/market">Market Prices</Link>
          <Link to="/schemes">Government Schemes</Link>

        </div>


        {/* Contact */}
        <div className="footer-column footer-contact">

          <h3>Contact</h3>

          <p>
            <FaMapMarkerAlt />
            India
          </p>

          <p>
            <FaEnvelope />
            support@krishisahay.com
          </p>

          <p>
            <FaPhone />
            +91 XXXXX XXXXX
          </p>

        </div>

      </div>


      {/* Bottom */}
      <div className="footer-bottom">

        <p>
          © 2026 <strong>KrishiSahay</strong>.
          All rights reserved.
        </p>

        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
```
