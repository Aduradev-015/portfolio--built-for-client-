// src/pages/Services.js
import React from 'react';
import { motion } from 'framer-motion';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'Video Editing',
      description: 'Professional video editing services including color grading, sound design, and motion graphics.',
      features: ['4K Video Editing', 'Color Correction', 'Motion Graphics', 'Sound Design']
    },
    {
      title: 'Graphic Design',
      description: 'Creative graphic design solutions for branding, marketing materials, and digital assets.',
      features: ['Logo Design', 'Brand Identity', 'Print Design', 'Digital Graphics']
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered design approach creating intuitive and engaging digital experiences.',
      features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing']
    },
    {
      title: 'Web Development',
      description: 'Modern web development using React.js, creating responsive and performant applications.',
      features: ['React.js Development', 'Responsive Design', 'API Integration', 'Performance Optimization']
    }
  ];

  return (
    <div className="services">
      <div className="container">
        <h1>My Services</h1>
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;