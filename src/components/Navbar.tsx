// src/components/Navbar.tsx
'use client';

import React from 'react';

interface NavbarProps {
  isNavOpen: boolean;
  onClose: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isNavOpen, onClose }) => {
  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    const target = event.currentTarget;
    const hash = target.getAttribute('href');

    if (hash && hash.startsWith('#')) {
      event.preventDefault(); // Prevent default anchor behavior

      // Close the navbar and fade-out effect
      onClose();

      // Smooth scroll to the section
      const section = document.querySelector(hash);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`nav-menu ${isNavOpen ? 'open' : ''}`}>
      <div className="close-nav-menu outer-shadow hover-in-shadow" onClick={onClose}>&times;</div>
      <div className="nav-menu-inner">
        <ul>
          <li><a href="#home" className="link-item inner-shadow active" onClick={handleLinkClick}>Home</a></li>
          <li><a href="#about" className="link-item outer-shadow hover-in-shadow" onClick={handleLinkClick}>About</a></li>
          <li><a href="#services" className="link-item outer-shadow hover-in-shadow" onClick={handleLinkClick}>Services</a></li>
          <li><a href="#portfolio" className="link-item outer-shadow hover-in-shadow" onClick={handleLinkClick}>Portfolio</a></li>
          <li><a href="#testimonial" className="link-item outer-shadow hover-in-shadow" onClick={handleLinkClick}>Testimonial</a></li>
          <li><a href="#contact" className="link-item outer-shadow hover-in-shadow" onClick={handleLinkClick}>Contact</a></li>
        </ul>
      </div>
      <p className="copyright-text">&copy; 2022 L'Phi Hub</p>
    </nav>
  );
};

export default Navbar;
