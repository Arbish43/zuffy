// src/components/Footer.js
import React from 'react';
import '../styles/components/Footer.css';
const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>PawFriends</h3>
            <p>Helping pets find loving homes since 2010.</p>
            <div className="social-icons">
              <a href="#facebook">FB</a>
              <a href="#instagram">IG</a>
              <a href="#twitter">TW</a>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#adopt">Adopt a Pet</a></li>
              <li><a href="#process">Adoption Process</a></li>
              <li><a href="#success">Success Stories</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>123 Pet Lane, Animal City</p>
            <p>info@pawfriends.com</p>
            <p>(555) 123-4567</p>
          </div>
          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Subscribe to get updates on new pets</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email" />
              <button className="btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 PawFriends Pet Adoption. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;