// src/components/PortfolioSection.tsx
'use client';

import React, { useState, useEffect, useRef, createRef, RefObject } from 'react';

// Define a type for portfolio items for better type safety
interface PortfolioItem {
  id: number;
  category: string;
  title: string;
  imageUrl: string;
  screenshots: string[];
  brief: string;
  date: string;
  client: string;
  tools: string;
  web?: string;
}

// Sample data for portfolio items (replace with actual data later)
const portfolioData: PortfolioItem[] = [
  {
    id: 1,
    category: 'e-learning',
    title: 'Personal Portfolio',
    imageUrl: '/images/profile.jpeg',
    screenshots: ['/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg'],
    brief: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore necessitatibus aliquam laboriosam eum laborum accusamus repudiandae. Asperiores numquam nostrum voluptate, illum atque fugiat cumque consequatur exercitationem possimus natus excepturi beatae.',
    date: '2020',
    client: 'Balaga inc.',
    tools: 'html, css, javascript',
  },
  {
    id: 2,
    category: 'e-commerce',
    title: 'E Commerce',
    imageUrl: '/images/profile.jpeg',
    screenshots: ['/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg'],
    brief: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore necessitatibus aliquam laboriosam eum laborum accusamus repudiandae. Asperiores numquam nostrum voluptate, illum atque fugiat cumque consequatur exercitationem possimus natus excepturi beatae.',
    date: '2020',
    client: 'Balaga inc.',
    tools: 'html, css, javascript',
  },
  {
    id: 3,
    category: 'web-application',
    title: 'Go Ahead Homes',
    imageUrl: '/images/profile.jpeg',
    screenshots: ['/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg'],
    brief: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore necessitatibus aliquam laboriosam eum laborum accusamus repudiandae. Asperiores numquam nostrum voluptate, illum atque fugiat cumque consequatur exercitationem possimus natus excepturi beatae.',
    date: '2020',
    client: 'Balaga inc.',
    tools: 'html, css, javascript',
  },
  {
    id: 4,
    category: 'web-application',
    title: 'Personal Portfolio',
    imageUrl: '/images/profile.jpeg',
    screenshots: ['/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg'],
    brief: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore necessitatibus aliquam laboriosam eum laborum accusamus repudiandae. Asperiores numquam nostrum voluptate, illum atque fugiat cumque consequatur exercitationem possimus natus excepturi beatae.',
    date: '2020',
    client: 'Balaga inc.',
    tools: 'html, css, javascript',
  },
  {
    id: 5,
    category: 'e-commerce',
    title: 'Personal Portfolio',
    imageUrl: '/images/profile.jpeg',
    screenshots: ['/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg'],
    brief: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore necessitatibus aliquam laboriosam eum laborum accusamus repudiandae. Asperiores numquam nostrum voluptate, illum atque fugiat cumque consequatur exercitationem possimus natus excepturi beatae.',
    date: '2020',
    client: 'Balaga inc.',
    tools: 'html, css, javascript',
  },
  {
    id: 6,
    category: 'mobile-app',
    title: 'Personal Portfolio',
    imageUrl: '/images/profile.jpeg',
    screenshots: ['/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg', '/images/profile.jpeg'],
    brief: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore necessitatibus aliquam laboriosam eum laborum accusamus repudiandae. Asperiores numquam nostrum voluptate, illum atque fugiat cumque consequatur exercitationem possimus natus excepturi beatae.',
    date: '2022',
    client: 'Tramango inc.',
    tools: 'html, css, javascript',
  },
];

const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentProject, setCurrentProject] = useState<PortfolioItem | null>(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Use useRef to hold an array of refs for HTMLDivElements
  const portfolioItemRefs = useRef<(RefObject<HTMLDivElement | null>)[]>([]);

  // Initialize refs when the component mounts or when portfolioData changes
  useEffect(() => {
    portfolioItemRefs.current = portfolioData.map(() => createRef<HTMLDivElement | null>());
  }, [portfolioData]); // Re-initialize if portfolioData changes

  const portfolioPopupRef = useRef<HTMLDivElement>(null);
  const ppDetailsRef = useRef<HTMLDivElement>(null);
  const ppProjectDetailsBtnRef = useRef<HTMLButtonElement>(null);

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
  };

  const openPopup = (item: PortfolioItem) => {
    setCurrentProject(item);
    setIsPopupOpen(true);
    document.body.classList.add('stop-scrolling'); // Prevent background scrolling
    // Reset slide index when opening a new project
    setCurrentSlideIndex(0);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    document.body.classList.remove('stop-scrolling');
    setCurrentProject(null);
    // Reset any expanded details
    if (ppDetailsRef.current && ppDetailsRef.current.classList.contains('active')) {
      toggleProjectDetails();
    }
  };

  const toggleProjectDetails = () => {
    if (ppDetailsRef.current && ppProjectDetailsBtnRef.current) {
      ppDetailsRef.current.classList.toggle('active');
      ppProjectDetailsBtnRef.current.querySelector('i')?.classList.toggle('fa-minus');
      ppProjectDetailsBtnRef.current.querySelector('i')?.classList.toggle('fa-plus');
    }
  };

  const nextSlide = () => {
    if (currentProject && currentProject.screenshots.length > 0) {
      setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % currentProject.screenshots.length);
    }
  };

  const prevSlide = () => {
    if (currentProject && currentProject.screenshots.length > 0) {
      setCurrentSlideIndex((prevIndex) => (prevIndex - 1 + currentProject.screenshots.length) % currentProject.screenshots.length);
    }
  };

  // Effect to handle closing popup with Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isPopupOpen) {
        closePopup();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isPopupOpen]);

  // Effect to handle closing popup by clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isPopupOpen && portfolioPopupRef.current && !portfolioPopupRef.current.contains(event.target as Node)) {
        closePopup();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isPopupOpen]);

  const filteredItems = activeFilter === 'all'
    ? portfolioData
    : portfolioData.filter(item => item.category === activeFilter);

  return (
    <section className="portfolio-section section" id="portfolio">
      <div className="container">
        <div className="row">
          <div className="section-title">
            <h2 data-heading="portfolio">Latest Works</h2>
          </div>
        </div>
        <div className="row">
          <div className="portfolio-filter">
            <span
              className={`filter-item outer-shadow hover-in-shadow ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => handleFilterClick('all')}
            >
              all
            </span>
            <span
              className={`filter-item hover-in-shadow ${activeFilter === 'web-application' ? 'active' : ''}`}
              onClick={() => handleFilterClick('web-application')}
            >
              web application
            </span>
            <span
              className={`filter-item hover-in-shadow ${activeFilter === 'mobile-app' ? 'active' : ''}`}
              onClick={() => handleFilterClick('mobile-app')}
            >
              mobile app
            </span>
            <span
              className={`filter-item hover-in-shadow ${activeFilter === 'e-commerce' ? 'active' : ''}`}
              onClick={() => handleFilterClick('e-commerce')}
            >
              e commerce
            </span>
            <span
              className={`filter-item hover-in-shadow ${activeFilter === 'e-learning' ? 'active' : ''}`}
              onClick={() => handleFilterClick('e-learning')}
            >
              e learning
            </span>
          </div>
        </div>
        <div className="row portfolio-items">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="portfolio-item"
              data-category={item.category}
              // Assign ref to the element directly using the array of refs
              ref={portfolioItemRefs.current[index]}
            >
              <div className="portfolio-item-inner outer-shadow" onClick={() => openPopup(item)}>
                <div className="portfolio-item-img">
                  <img src={item.imageUrl} alt={item.title} data-screenshots={item.screenshots.join(', ')} />
                  <span className="view-project">view project</span>
                </div>
                <p className="portfolio-item-title">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Portfolio Popup */}
      {isPopupOpen && currentProject && (
        <div className="pp portfolio-popup open" ref={portfolioPopupRef}>
          <div className="pp-details" ref={ppDetailsRef}>
            <div className="pp-details-inner">
              <div className="pp-title">
                <h2>{currentProject.title}</h2>
                <p>Category - <span className="pp-project-category">{currentProject.category.replace('-', ' ')}</span></p>
              </div>
              <div className="pp-project-details">
                <div className="row">
                  <div className="description">
                    <h3>Project Brief:</h3>
                    <p>{currentProject.brief}</p>
                  </div>
                  <div className="info">
                    <h3>Project Info:</h3>
                    <ul>
                      <li>Date - <span>{currentProject.date}</span></li>
                      <li>Client - <span>{currentProject.client}</span></li>
                      <li>Tools - <span>{currentProject.tools}</span></li>
                      {currentProject.web && (
                        <li>Web - <span><a href={currentProject.web} target="_blank" rel="noopener noreferrer">{currentProject.web}</a></span></li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="separator"></div>
          <div className="pp-main">
            <div className="pp-main-inner">
              <button
                ref={ppProjectDetailsBtnRef}
                className="pp-project-details-btn outer-shadow hover-in-shadow"
                onClick={toggleProjectDetails}
              >
                Project Details <i className="fas fa-plus"></i>
              </button>
              <div className="pp-close outer-shadow hover-in-shadow" onClick={closePopup}>&times;</div>
              <img src={currentProject.screenshots[currentSlideIndex]} alt={currentProject.title} className="pp-img outer-shadow" />
              <div className="pp-counter">{currentSlideIndex + 1} of {currentProject.screenshots.length}</div>
            </div>
            {currentProject.screenshots.length > 1 && (
              <>
                <div className="pp-prev" onClick={prevSlide}><i className="fas fa-play"></i></div>
                <div className="pp-next" onClick={nextSlide}><i className="fas fa-play"></i></div>
              </>
            )}
            <div className="pp-loader"><div></div></div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;
