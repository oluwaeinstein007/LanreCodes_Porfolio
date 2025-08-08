// src/components/ContactSection.tsx
'use client';

import React, { useState } from 'react';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Implement actual form submission logic (e.g., API call)
    console.log('Form submitted:', formData);
    // Optionally clear form after submission
    setFormData({
      name: '',
      email: '',
      subject: '',
      phone: '',
      message: '',
    });
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <div className="row">
          <div className="section-title">
            <h2 data-heading="contact">Get In Touch</h2>
          </div>
        </div>
        <div className="row">
          {/* Contact items */}
          <div className="contact-item">
            <div className="contact-item-inner outer-shadow">
              <a href="tel:+2348057322330"><i className="fas fa-phone"></i></a>
              <span>Phone</span>
              <p>+2348057322330</p>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-item-inner outer-shadow">
              <a href="mailto:slanre26@gmail.com?subject=I have a job for you&body=Hello Lanre" target="_blank" rel="noopener noreferrer"><i className="fas fa-envelope"></i></a>
              <span>Email</span>
              <a href="mailto:slanre26@gmail.com?subject=I have a job for you&body=Hello Lanre" target="_blank" rel="noopener noreferrer">
                <p>slanre26@gmail.com</p>
              </a>
            </div>
          </div>
          <div className="contact-item" id="address">
            <div className="contact-item-inner outer-shadow">
              <a href="/locator"><i className="fas fa-map-marker-alt"></i></a>
              <a href="/locator"><span>Address</span></a>
              <p>Jamiu Raji Street, Ikotun, Lagos</p>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              {/* @csrf is a Laravel directive, will need to be replaced or handled differently in Next.js */}
              <div className="row">
                <div className="w-50">
                  <div className="input-group outer-shadow hover-in-shadow">
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      className="input-control"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="input-group outer-shadow hover-in-shadow">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      className="input-control"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="input-group outer-shadow hover-in-shadow">
                    <input
                      type="text"
                      name="subject"
                      placeholder="Subject"
                      className="input-control"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="input-group outer-shadow hover-in-shadow">
                    <input
                      type="text"
                      name="phone"
                      placeholder="Phone Number"
                      className="input-control"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="w-50">
                  <div className="input-group outer-shadow hover-in-shadow">
                    <textarea
                      className="input-control"
                      name="message"
                      id="message"
                      placeholder="Message"
                      cols={30}
                      rows={10}
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="submit-btn">
                  <button type="submit" className="btn-1 outer-shadow hover-in-shadow">Send Email</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Map Section - Placeholder */}
      <div className="map">
        {/* Map component would go here */}
      </div>
    </section>
  );
};

export default ContactSection;
