// src/components/TestimonialSection.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';

interface Testimonial {
  text: string;
  name: string;
  title: string;
  imageUrl: string;
}

const testimonials: Testimonial[] = [
  {
    text: 'Lanre is a great individual who is professional and very easy to work with. He makes himself available to his client. He takes the project given as his own and always offer solutions to any issues at hand.',
    name: 'Emmanuel Eleruja',
    title: 'CEO, Balaga',
    imageUrl: '/images/Eleruja.jpeg',
  },
  {
    text: 'Lanre is a self driven Fullstack developer which I have had the opportunity of working with on certain projects, full of life and ready to find solutions when stuck.',
    name: 'Segun Akanbi',
    title: 'Team Lead, Fullstack Dev.',
    imageUrl: '/images/Segun.jpeg',
  },
  {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus nesciunt totam consequuntur fuga dolorum sit accusantium optio minus doloremque iusto, tempora culpa nobis ducimus asperiores sapiente reprehenderit similique ut quis.',
    name: 'Emmanuel Momoh',
    title: 'Team Lead, Tramango',
    imageUrl: '/images/EmmaMomoh.jpeg',
  },
  {
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus nesciunt totam consequuntur fuga dolorum sit accusantium optio minus doloremque iusto, tempora culpa nobis ducimus asperiores sapiente reprehenderit similique ut quis.',
    name: 'Elon Musk',
    title: '', // Elon Musk's title is not provided in the original HTML
    imageUrl: '/images/propix.jpeg',
  },
];

const TestimonialSection = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const slideWidth = sliderContainerRef.current?.offsetWidth || 0;

  const nextSlide = () => {
    setActiveSlideIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveSlideIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    // Auto-slide functionality could be added here if desired
    // For now, manual navigation is implemented via buttons
  }, []);

  // Update slider position when activeSlideIndex changes
  useEffect(() => {
    if (sliderRef.current && slideWidth > 0) {
      sliderRef.current.style.marginLeft = `-${activeSlideIndex * slideWidth}px`;
    }
  }, [activeSlideIndex, slideWidth]);

  // Update slideWidth when the container resizes or mounts
  useEffect(() => {
    const handleResize = () => {
      if (sliderContainerRef.current) {
        const newSlideWidth = sliderContainerRef.current.offsetWidth;
        // Update slider position if width changes
        if (sliderRef.current && newSlideWidth > 0) {
          sliderRef.current.style.marginLeft = `-${activeSlideIndex * newSlideWidth}px`;
        }
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call to set width

    return () => window.removeEventListener('resize', handleResize);
  }, [activeSlideIndex]); // Re-run if activeSlideIndex changes to ensure correct positioning

  return (
    <section className="testimonial-section section" id="testimonial">
      <div className="container">
        <div className="row">
          <div className="section-title">
            <h2 data-heading="testimonial">Clients Says</h2>
          </div>
        </div>
        <div className="row">
          <div className="testi-box">
            <div className="testi-slider outer-shadow" ref={sliderContainerRef}>
              <div className="testi-slider-container" ref={sliderRef} style={{ width: `${testimonials.length * 100}%` }}>
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`testi-item ${index === activeSlideIndex ? 'active' : ''}`}
                  >
                    <img src={testimonial.imageUrl} alt="testimonial" />
                    <i className="fas fa-quote-left left"></i>
                    <i className="fas fa-quote-right right"></i>
                    <p>{testimonial.text}</p>
                    <span>{testimonial.name}</span>
                    {testimonial.title && <p>{testimonial.title}</p>}
                  </div>
                ))}
              </div>
            </div>
            <div className="testi-slider-nav">
              <span className="prev outer-shadow hover-in-shadow" onClick={prevSlide}><i className="fas fa-angle-left"></i></span>
              <span className="next outer-shadow hover-in-shadow" onClick={nextSlide}><i className="fas fa-angle-right"></i></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
