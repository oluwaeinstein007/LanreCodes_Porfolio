// src/components/ServicesSection.tsx
'use client';

import React from 'react';

interface ServiceItemProps {
  icon: string;
  title: string;
  description: string;
}

const ServiceItem: React.FC<ServiceItemProps> = ({ icon, title, description }) => (
  <div className="service-item">
    <div className="service-item-inner outer-shadow">
      <div className="icon inner-shadow">
        <i className={icon}></i>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  </div>
);

const ServicesSection = () => {
  const services = [
    { icon: 'fas fa-code', title: 'Web Development', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nesciunt eos fuga. Provident perspiciatis quaerat, ab rem officia totam, reiciendis dolore consequatur dignissimos quam harum hic sapiente cupiditate suscipit iure.' },
    { icon: 'fas fa-bullhorn', title: 'Web Development', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nesciunt eos fuga. Provident perspiciatis quaerat, ab rem officia totam, reiciendis dolore consequatur dignissimos quam harum hic sapiente cupiditate suscipit iure.' },
    { icon: 'fas fa-search', title: 'Web Development', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nesciunt eos fuga. Provident perspiciatis quaerat, ab rem officia totam, reiciendis dolore consequatur dignissimos quam harum hic sapiente cupiditate suscipit iure.' },
    { icon: 'fas fa-palette', title: 'Web Development', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nesciunt eos fuga. Provident perspiciatis quaerat, ab rem officia totam, reiciendis dolore consequatur dignissimos quam harum hic sapiente cupiditate suscipit iure.' },
    { icon: 'fas fa-mobile-alt', title: 'Web Development', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nesciunt eos fuga. Provident perspiciatis quaerat, ab rem officia totam, reiciendis dolore consequatur dignissimos quam harum hic sapiente cupiditate suscipit iure.' },
    { icon: 'fas fa-laptop-code', title: 'Web Development', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias nesciunt eos fuga. Provident perspiciatis quaerat, ab rem officia totam, reiciendis dolore consequatur dignissimos quam harum hic sapiente cupiditate suscipit iure.' },
  ];

  return (
    <section className="service-section section" id="services">
      <div className="container">
        <div className="row">
          <div className="section-title">
            <h2 data-heading="Services">What I do</h2>
          </div>
        </div>
        <div className="row">
          {services.map((service, index) => (
            <ServiceItem
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
