import React from 'react';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const Skills = () => {
  const { skillsSection, skills } = portfolioData;

  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">{skillsSection.title}</h2>
      <p className="section-subtitle">{skillsSection.subtitle}</p>
      
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-item glass-card delay-1">
            <div className="skill-info">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percent">{skill.level}%</span>
            </div>
            <div className="skill-bar-bg">
              <div 
                className="skill-bar-fill" 
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
