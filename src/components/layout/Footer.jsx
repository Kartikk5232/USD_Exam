import React from 'react';
import { HeartHandshake, MessageCircle, Share2, Globe } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="brand">
          <HeartHandshake className="logo-icon" />
          <span className="logo-text">VolunMatch</span>
          <p className="mt-2 text-muted">Connecting passionate volunteers with impactful NGOs globally.</p>
        </div>
        <div className="links">
          <h3>Platform</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">How it works</a></li>
            <li><a href="#">Success Stories</a></li>
          </ul>
        </div>
        <div className="socials">
          <h3>Contact Us</h3>
          <div className="social-icons">
            <a href="#"><MessageCircle size={20} /></a>
            <a href="#"><Share2 size={20} /></a>
            <a href="#"><Globe size={20} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 VolunMatch. All rights reserved.</p>
      </div>
    </footer>
  );
};
