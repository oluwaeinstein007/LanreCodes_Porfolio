// src/components/Header.tsx
'use client';

import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
    document.body.classList.toggle("stop-scrolling");
    // The fade-out effect might need a separate handler or be managed within the Navbar component
  };

  // Effect to handle closing nav if clicking outside (or on fade-out effect)
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const navMenu = document.querySelector(".nav-menu");
      const hamburgerBtn = document.querySelector(".hamburger-btn");
      if (navMenu && hamburgerBtn && !navMenu.contains(event.target as Node) && !hamburgerBtn.contains(event.target as Node)) {
        if (isNavOpen) {
          setIsNavOpen(false);
          document.body.classList.remove("stop-scrolling");
        }
      }
    };

    document.addEventListener('click', handleOutsideClick);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [isNavOpen]);

  return (
    <header className="header">
      <div className="container">
        <div className="row justify-content-between">
          <div className="logo">
            <a href="/" className="outer-shadow hover-in-shadow">
              L
            </a>
          </div>
          <div className="hamburger-btn outer-shadow hover-in-shadow" onClick={toggleNav}>
            <span></span>
          </div>
        </div>
      </div>
      {/* Navbar component will be rendered conditionally or managed separately */}
    </header>
  );
};

export default Header;
