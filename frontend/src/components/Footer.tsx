import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo">
              <div className="logo-icon">⚡</div>
              <div className="logo-text">
                <span className="logo-title">EnergyAI</span>
                <span className="logo-subtitle">Waste Detection</span>
              </div>
            </div>
            <p className="footer-desc">
              AI-powered energy waste detection system helping businesses reduce costs and improve sustainability.
            </p>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <Link to="/upload">Insights</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/analysis">Analysis</Link>
            <Link to="/about">Documentation</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <a href="/docs">API Docs</a>
            <a href="#blog">Blog</a>
            <a href="#support">Support</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 EnergyAI. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
