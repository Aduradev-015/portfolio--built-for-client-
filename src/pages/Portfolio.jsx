// src/pages/Portfolio.js
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Portfolio.css';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Brand Video Campaign',
      category: 'video',
      image: '/assets/video-project-1.jpg',
      description: 'Complete video production for brand campaign'
    },
    {
      id: 2,
      title: 'E-commerce Website',
      category: 'web',
      image: '/assets/web-project-1.jpg',
      description: 'React.js e-commerce platform with modern UI'
    },
    {
      id: 3,
      title: 'Mobile App UI/UX',
      category: 'uiux',
      image: '/assets/uiux-project-1.jpg',
      description: 'User experience design for mobile application'
    },
    {
      id: 4,
      title: 'Brand Identity Design',
      category: 'graphic',
      image: '/assets/graphic-project-1.jpg',
      description: 'Complete branding and visual identity'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Work' },
    { key: 'video', label: 'Video Editing' },
    { key: 'graphic', label: 'Graphic Design' },
    { key: 'uiux', label: 'UI/UX Design' },
    { key: 'web', label: 'Web Development' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <div className="portfolio">
      <div className="container">
        <h1>My Portfolio</h1>
        
        {/* Filter Buttons */}
        <div className="filter-buttons">
          {filters.map(filter => (
            <button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <button className="view-project">View Project</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;