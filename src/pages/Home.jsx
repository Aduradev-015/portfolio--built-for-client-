// src/pages/Home.js
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiVideo, FiLayout, FiCode, FiPenTool } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const skills = [
    { icon: <FiVideo />, title: 'Video Editing', desc: 'Professional video editing and post-production' },
    { icon: <FiPenTool />, title: 'Graphic Design', desc: 'Creative visual design and branding' },
    { icon: <FiLayout />, title: 'UI/UX Design', desc: 'User-centered interface and experience design' },
    { icon: <FiCode />, title: 'Web Development', desc: 'Modern web applications with React.js' }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Creative <span>Designer & Developer</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Bringing ideas to life through video editing, graphic design, UI/UX, and web development
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/portfolio" className="cta-button">View My Work</Link>
            <Link to="/contact" className="cta-button secondary">Get In Touch</Link>
          </motion.div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="skills-overview">
        <div className="container">
          <h2>What I Do</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="skill-card"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.title}</h3>
                <p>{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;