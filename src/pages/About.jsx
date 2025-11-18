// src/pages/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const skills = [
    { name: 'Video Editing', percentage: 90 },
    { name: 'Graphic Design', percentage: 85 },
    { name: 'UI/UX Design', percentage: 88 },
    { name: 'Web Development', percentage: 82 },
    { name: 'Motion Graphics', percentage: 75 },
    { name: 'Brand Identity', percentage: 80 }
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '25+', label: 'Happy Clients' },
    { number: '3+', label: 'Years Experience' },
    { number: '15+', label: 'Awards Won' }
  ];

  return (
    <div className="about">
      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <motion.div 
              className="about-image"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="image-frame">
                <img 
                  src="/assets/profile.jpg" 
                  alt="Creative Professional" 
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/500x600/667eea/ffffff?text=Your+Photo';
                  }}
                />
              </div>
            </motion.div>

            <motion.div 
              className="about-text"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1>About Me</h1>
              <p>
                Hello! I'm a passionate creative professional with expertise in video editing, 
                graphic design, UI/UX design, and web development. With over 3 years of experience, 
                I've helped numerous clients bring their ideas to life through compelling visual 
                storytelling and innovative digital solutions.
              </p>
              <p>
                My journey began with a love for visual arts and evolved into a comprehensive 
                skill set that spans across multiple creative disciplines. I believe in creating 
                work that not only looks beautiful but also serves a purpose and delivers 
                measurable results.
              </p>
              <p>
                When I'm not designing or coding, you can find me exploring new technologies, 
                learning about emerging design trends, or working on personal creative projects 
                that challenge my skills and perspective.
              </p>
              
              <div className="cta-buttons">
                <a href="/portfolio" className="cta-button">View My Work</a>
                <a href="/contact" className="cta-button secondary">Get In Touch</a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-item"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            My Skills
          </motion.h2>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="skill-item"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.percentage}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div 
                    className="skill-progress"
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.percentage}%` }}
                    transition={{ duration: 1.5, delay: index * 0.2 + 0.5 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; // This is the default export that was missing