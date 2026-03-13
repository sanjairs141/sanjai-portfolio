import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import './Education.css';

const Education = () => {
  const { title, subtitle, items } = portfolioData.education;
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = sectionRef.current.querySelectorAll('.edu-card');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="education" className="education-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            {title.split('').map((char, i) => (
              <span key={i} className="title-char" style={{ animationDelay: `${i * 0.1}s` }}>
                {char}
              </span>
            ))}
          </h2>
          <p className="section-subtitle">{subtitle}</p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          {items.map((item, index) => (
            <div className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`} key={index}>
              <div className="edu-card">
                <div className="edu-card-content">
                  <div className="edu-year-badge">{item.year}</div>
                  <h3 className="edu-title">{item.title}</h3>
                  <h4 className="edu-school">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                    {item.school}
                  </h4>
                  <p className="edu-description">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
