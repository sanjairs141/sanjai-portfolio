import React from 'react';
import { portfolioData } from '../data/portfolioData';
import './Hero.css';

const Hero = () => {
  const { hero } = portfolioData;

  return (
    <section id="home" className="hero-section">
      <div className="hero-content animate-fade-in-up">
        <h1 className="hero-title">
          {hero.titleStart} <span className="gradient-text">{hero.titleHighlight}</span>{hero.titleEnd}
        </h1>
        <p className="hero-subtitle delay-1 animate-fade-in-up">
          {hero.subtitle}
        </p>
        <div className="hero-cta delay-2 animate-fade-in-up">
          <a href={hero.primaryCta.link} className="btn btn-primary">{hero.primaryCta.text}</a>
          <a href={hero.secondaryCta.link} className="btn btn-outline">{hero.secondaryCta.text}</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
