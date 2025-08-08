// src/components/StyleSwitcher.tsx
'use client';

import React, { useState, useEffect } from 'react';

const StyleSwitcher = () => {
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light'); // Default to light

  // Function to toggle the theme
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Effect to apply theme class to body and update localStorage
  useEffect(() => {
    const currentTheme = localStorage.getItem('theme') || 'light';
    setTheme(currentTheme as 'light' | 'dark');
    if (currentTheme === 'dark') {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, []); // Run only on mount to initialize theme

  // Effect to update body class and localStorage when theme state changes
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]); // Re-run when theme state changes

  const toggleSwitcher = () => {
    setIsSwitcherOpen(!isSwitcherOpen);
  };

  const setActiveStyle = (color: string) => {
    localStorage.setItem("color", color);
    changeColor();
  };

  const changeColor = () => {
    const alternateStyles = document.querySelectorAll(".alternate-style");
    alternateStyles.forEach((style) => {
      if (localStorage.getItem("color") === style.getAttribute("title")) {
        style.removeAttribute("disabled");
      } else {
        style.setAttribute("disabled", "true");
      }
    });
  };

  // Initialize color on component mount
  useEffect(() => {
    if (localStorage.getItem("color")) {
      changeColor();
    }
  }, []);

  // Close switcher on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isSwitcherOpen) {
        setIsSwitcherOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSwitcherOpen]);

  return (
    <div className={`style-switcher outer-shadow ${isSwitcherOpen ? 'open' : ''}`}>
      <div className="style-switcher-toggler s-icon outer-shadow hover-in-shadow" onClick={toggleSwitcher}>
        <i className="fas fa-cog fa-spin"></i>
      </div>
      <div className="day-night s-icon outer-shadow hover-in-shadow" onClick={toggleTheme}>
        <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
      </div>
      <h4>Themes</h4>
      <div className="colors">
        <span className="color-1" onClick={() => setActiveStyle('color-1')}></span>
        <span className="color-2" onClick={() => setActiveStyle('color-2')}></span>
        <span className="color-3" onClick={() => setActiveStyle('color-3')}></span>
        <span className="color-4" onClick={() => setActiveStyle('color-4')}></span>
        <span className="color-5" onClick={() => setActiveStyle('color-5')}></span>
      </div>
    </div>
  );
};

export default StyleSwitcher;
