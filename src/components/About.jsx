import React from 'react';
import { portfolioData } from '../data/portfolioData';
import './About.css';

const About = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="section-container">
      <h2 className="section-title">{about.title}</h2>
      <p className="section-subtitle">{about.subtitle}</p>
      
      <div className="about-content glass-card">
        <div className="about-image-container">
          <div className="about-profile-img-wrap">
            {about.profileImg ? (
              <img src={about.profileImg} alt={about.greeting} className="about-profile-img" />
            ) : (
              <div className="about-placeholder-img">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
            )}
          </div>
        </div>
        <div className="about-text">
          <h3>{about.greeting}</h3>
          {about.paragraphs.map((paragraph, index) => (
             <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
