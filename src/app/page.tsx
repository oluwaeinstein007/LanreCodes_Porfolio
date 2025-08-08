// src/app/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import AboutSection from '@/components/AboutSection';
import PortfolioSection from '@/components/PortfolioSection';
import TestimonialSection from '@/components/TestimonialSection';
import ServicesSection from '@/components/ServicesSection';
import ContactSection from '@/components/ContactSection';
import StyleSwitcher from '@/components/StyleSwitcher';

export default function Home() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isFadeOutActive, setIsFadeOutActive] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true); // State for preloader visibility

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
    document.body.classList.toggle("stop-scrolling");
    if (!isNavOpen) { // If opening the nav
      setIsFadeOutActive(false); // Ensure fade out is not active when opening
    }
  };

  const closeNav = () => {
    setIsNavOpen(false);
    document.body.classList.remove("stop-scrolling");
    setIsFadeOutActive(true); // Activate fade out when closing
    setTimeout(() => {
      setIsFadeOutActive(false); // Remove fade out after animation
    }, 300);
  };

  // Effect to handle closing nav if clicking outside
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const navMenu = document.querySelector(".nav-menu");
      const hamburgerBtn = document.querySelector(".hamburger-btn");
      // Check if the click is outside the nav menu and the hamburger button
      if (navMenu && hamburgerBtn && !navMenu.contains(event.target as Node) && !hamburgerBtn.contains(event.target as Node)) {
        if (isNavOpen) {
          closeNav();
        }
      }
    };

    document.addEventListener('click', handleOutsideClick);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [isNavOpen]); // Re-run effect if isNavOpen changes

  // Effect to handle smooth scrolling and active link highlighting
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".section");
      const navLinks = document.querySelectorAll(".nav-menu .link-item");
      let currentSection = '';

      sections.forEach(section => {
        // Cast section to HTMLElement to access offsetTop and clientHeight
        const htmlSection = section as HTMLElement;
        const sectionTop = htmlSection.offsetTop;
        const sectionHeight = htmlSection.clientHeight;
        // Adjust scroll offset based on header height if necessary
        if (window.scrollY >= sectionTop - 50) { // 50px offset for header
          currentSection = section.getAttribute('id') || '';
        }
      });

      navLinks.forEach(link => {
        link.classList.remove("active", "inner-shadow");
        link.classList.add("outer-shadow", "hover-in-shadow");
        if (link.getAttribute('href') === `#${currentSection}`) {
          link.classList.add("active", "inner-shadow");
          link.classList.remove("outer-shadow", "hover-in-shadow");
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call to set active link on page load
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // Empty dependency array means this effect runs once on mount

  // Effect to handle preloader visibility
  useEffect(() => {
    // Simulate preloader removal after a delay (e.g., 2 seconds)
    const timer = setTimeout(() => {
      setShowPreloader(false);
    }, 2000);

    return () => clearTimeout(timer); // Cleanup the timer on component unmount
  }, []);

  return (
    <>
      <Head>
        <title>Lanre's Portfolio</title>
        <meta name="description" content="Lanre's Portfolio Website" />
        <link rel="icon" href="/favicon.ico" />
        {/* Add other meta tags or links here if needed */}
      </Head>

      <main className="dark"> {/* Assuming 'dark' class is for overall theme */}
        {/* Preloader - This might be handled differently in Next.js, possibly with a layout component or a global CSS approach */}
        {/* The preloader logic from main.js needs to be refactored */}
        {showPreloader && ( // Conditionally render preloader
          <div className={`preloader ${isFadeOutActive ? 'fade-out' : ''}`}>
            <div className="box">
              <div></div>
              <div></div>
              <div></div>
            </div>
          </div>
        )}

        <Header />
        <Navbar isNavOpen={isNavOpen} onClose={closeNav} />
        <div className={`fade-out-effect ${isFadeOutActive ? 'active' : ''}`}></div>

        {/* Home Section */}
        <section className="home-section section active" id="home">
          <div className="effect-wrap">
            <div className="effect effect-1"></div>
            <div className="effect effect-2">
              <div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div>
            </div>
            <div className="effect effect-3"></div>
            <div className="effect effect-4"></div>
            <div className="effect effect-5">
              <div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div>
            </div>
          </div>
          <div className="container">
            <div className="row full-screen align-items-center">
              <div className="home-text">
                <p>Hello</p>
                <h2>I'm Lanre</h2>
                <h1>Software Developer</h1>
                <a href="#about" className="link-item btn-1 outer-shadow hover-in-shadow" onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}>More About Me</a>
              </div>
              <div className="home-img">
                <div className="img-box inner-shadow">
                  {/* Image path needs to be handled correctly in Next.js */}
                  <img src="/images/lanreFace.jpg" alt="profile pix" className="outer-shadow" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <AboutSection />

        {/* Services Section */}
        <ServicesSection />

        {/* Portfolio Section */}
        <PortfolioSection />

        {/* Testimonial Section */}
        <TestimonialSection />

        {/* Contact Section */}
        <ContactSection />

        {/* Map Section */}
        <div className="map">
          hello
        </div>

        {/* Portfolio Popup */}
        <div className="pp portfolio-popup">
          <div className="pp-details">
            <div className="pp-details-inner">
              <div className="pp-title">
                <h2>personal portfolio</h2>
                <p>Category - <span className="pp-project-category">Web Application</span></p>
              </div>
              <div className="pp-project-details">
                {/* Project details will be dynamically loaded */}
              </div>
            </div>
          </div>
          <div className="separator"></div>
          <div className="pp-main">
            <div className="pp-main-inner">
              <div className="pp-project-details-btn outer-shadow hover-in-shadow">Project Details <i className="fas fa-plus"></i></div>
              <div className="pp-close outer-shadow hover-in-shadow">&times;</div>
              <img src="/images/profile.jpeg" alt="Portfolio img" className="pp-img outer-shadow" />
              <div className="pp-counter">1 of 6</div>
            </div>
            <div className="pp-loader"><div></div></div>
            <div className="pp-prev"><i className="fas fa-play"></i></div>
            <div className="pp-next"><i className="fas fa-play"></i></div>
          </div>
        </div>

        {/* Style Switcher */}
        <StyleSwitcher />
      </main>
    </>
  );
}

// Helper functions for style switcher (will need to be moved to appropriate JS/TS files)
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

// Initial call to set theme color if saved
if (typeof window !== 'undefined' && localStorage.getItem("color")) {
  changeColor();
}

// Theme mode functions (will need to be moved to appropriate JS/TS files)
const themeMode = () => {
  if (localStorage.getItem("theme") !== null) {
    if (localStorage.getItem("theme") === "light") {
      document.body.classList.remove("dark");
    } else {
      document.body.classList.add("dark");
    }
  }
  updateIcon();
};

const updateIcon = () => {
  const dayNight = document.querySelector(".day-night");
  if (dayNight) { // Ensure dayNight element exists
    if (document.body.classList.contains("dark")) {
      dayNight.querySelector("i")?.classList.remove("fa-moon");
      dayNight.querySelector("i")?.classList.add("fa-sun");
    } else {
      dayNight.querySelector("i")?.classList.remove("fa-sun");
      dayNight.querySelector("i")?.classList.add("fa-moon");
    }
  }
};

// Call themeMode on initial load if in browser environment
if (typeof window !== 'undefined') {
  themeMode();
}

// Preloader logic (this will need to be handled with Next.js lifecycle or a layout component)
// For now, it's a placeholder.
// window.addEventListener("load", () => {
//   document.querySelector(".preloader").classList.add("fade-out");
//   setTimeout(() => {
//     document.querySelector(".preloader").style.display="none";
//   }, 600);
// });

// Note: The JavaScript functionality for navigation, tabs, portfolio popup, and testimonial slider
// will need to be refactored into separate React components or hooks.
// The direct DOM manipulation in main.js is not idiomatic in React.
// For example, the navigation menu toggle, tab switching, and portfolio popup logic
// will need to be managed using React state and event handlers.
// The style switcher logic also needs to be integrated into React components.
