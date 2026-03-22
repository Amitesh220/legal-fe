import { Link, useLocation } from 'react-router-dom';
import { Scale, Menu, X } from 'lucide-react';
import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <Scale className="logo-icon" />
          <div className="logo-text">
            <span className="logo-title">MISHRA</span>
            <span className="logo-subtitle">LEGAL & TAX ASSOCIATES</span>
          </div>
        </Link>
        
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/')}`} onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" className={`nav-link ${isActive('/about')}`} onClick={() => setIsOpen(false)}>Profile</Link>
          <Link to="/services" className={`nav-link ${isActive('/services')}`} onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/portal" className="btn nav-btn" onClick={() => setIsOpen(false)}>Client Portal</Link>
        </div>

        <button className="mobile-toggle" onClick={toggleMenu}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
