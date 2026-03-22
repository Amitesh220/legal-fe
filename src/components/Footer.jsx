import { Scale, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <div className="footer-logo">
            <Scale className="logo-icon" />
            <div className="logo-text">
              <span className="logo-title">MISHRA</span>
              <span className="logo-subtitle">LEGAL & TAX ASSOCIATES</span>
            </div>
          </div>
          <p className="footer-desc">
            Professional legal and tax consultancy services tailored to secure your business and personal assets.
          </p>
        </div>
        
        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">Advocate Profile</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portal">Client Portal</Link></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h3 className="footer-heading">Contact Info</h3>
          <ul className="footer-contact">
            <li><Phone size={18} /> +91 98765 43210</li>
            <li><Mail size={18} /> info@mishra-legal.com</li>
            <li><MapPin size={18} /> High Court Building, Chamber 42, New Delhi</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Mishra Legal & Tax Associates. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
