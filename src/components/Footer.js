import React from 'react';
import './Footer.css';
import { FaInstagram, FaFacebook, FaXTwitter, FaLinkedin } from "react-icons/fa6";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner container">
        <div className="footer-brand">
          <div className="brand-mark">☕</div>
          <div>
            <div className="brand-name">Kopeko Coffee</div>
            <div className="brand-small">Small-batch roastery & cafe</div>
          </div>
        </div>

       <nav className="footer-nav" aria-label="Social media">
  <a href="" target="_blank" rel="noopener noreferrer" aria-label="Kopeko on Instagram">
    <FaInstagram className="social-icon" /> Instagram
  </a>
  <a href="" target="_blank" rel="noopener noreferrer" aria-label="Kopeko on Facebook">
    <FaFacebook className="social-icon" /> Facebook
  </a>
  <a href="" target="_blank" rel="noopener noreferrer" aria-label="Kopeko on X">
    <FaXTwitter className="social-icon" /> X
  </a>
  <a href="" target="_blank" rel="noopener noreferrer" aria-label="Kopeko on LinkedIn">
    <FaLinkedin className="social-icon" /> LinkedIn
  </a>
</nav>


        <div className="footer-subscribe">
          <label htmlFor="foot-email" className="visually-hidden">Subscribe to newsletter</label>
          <input id="foot-email" type="email" placeholder="Your email" aria-label="Email address" />
          <button className="btn btn-sub">Subscribe</button>
        </div>

        <div className="footer-contact">
          <div>cappuccino assassino@kopeko.com</div>
        </div>
      </div>
    </footer>
  );
}
