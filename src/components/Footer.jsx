// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiMail, 
  FiPhone, 
  FiMapPin,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiGithub,
  FiYoutube
} from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];

  const services = [
    'Video Editing',
    'Graphic Design',
    'UI/UX Design',
    'Web Development',
    'Brand Identity'
  ];

  const socialLinks = [
    {
      icon: <FiTwitter />,
      name: 'Twitter',
      url: 'https://twitter.com/yourusername'
    },
    {
      icon: <FiInstagram />,
      name: 'Instagram',
      url: 'https://instagram.com/yourusername'
    },
    {
      icon: <FiLinkedin />,
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/yourusername'
    },
    {
      icon: <FiGithub />,
      name: 'GitHub',
      url: 'https://github.com/yourusername'
    },
    {
      icon: <FiYoutube />,
      name: 'YouTube',
      url: 'https://youtube.com/yourchannel'
    }
  ];

  const contactInfo = [
    {
      icon: <FiMail />,
      text: 'your.email@example.com',
      link: 'mailto:your.email@example.com'
    },
    {
      icon: <FiPhone />,
      text: '+234 807 631 8283',
      link: 'tel:+2348076318283'
    },
    {
      icon: <FiMapPin />,
      text: 'Lagos, Nigeria',
      link: '#'
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* About Section */}
          <div className="footer-about">
            <div className="footer-logo">
              Creative<span>Portfolio</span>
            </div>
            <p>
              Bringing creative visions to life through video editing, graphic design, 
              UI/UX design, and web development. Let's collaborate to create something 
              extraordinary together.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  whileHover={{ scale: 1.2, color: 'var(--accent-color)' }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link to={link.path}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-services">
            <h3>Services</h3>
            <ul>
              {services.map((service, index) => (
                <li key={index}>
                  <a href="/services">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h3>Contact Info</h3>
            {contactInfo.map((contact, index) => (
              <p key={index}>
                <span style={{ color: 'var(--accent-color)' }}>
                  {contact.icon}
                </span>
                {contact.link !== '#' ? (
                  <a href={contact.link} style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                    {contact.text}
                  </a>
                ) : (
                  <span>{contact.text}</span>
                )}
              </p>
            ))}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} Creative Portfolio. All rights reserved. | 
            Designed with ❤️ by Your Name
          </p>
          <div className="social-links mobile-only">
            {socialLinks.map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                whileHover={{ scale: 1.2, color: 'var(--accent-color)' }}
                whileTap={{ scale: 0.9 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;