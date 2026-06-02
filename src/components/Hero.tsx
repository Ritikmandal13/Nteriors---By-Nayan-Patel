import type { FC } from 'react';

const Hero: FC = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <img
          src="/assets/img4.jpg"
          alt="Luxury living room by Inspiration The Design Avenue"
          loading="eager"
        />
      </div>
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-eyebrow">
          <span>Luxury Interior Design &bull; Nagpur</span>
        </div>

        <h1 className="hero-title">
          <span className="line">
            <span className="line-inner">We Don't Just</span>
          </span>
          <span className="line">
            <span className="line-inner">Design Spaces,</span>
          </span>
          <span className="line">
            <span className="line-inner">
              We Craft <em>Lifestyles</em>
            </span>
          </span>
        </h1>

        <p className="hero-subtitle">
          Where architectural vision meets the art of living — creating bespoke interiors 
          that elevate every moment of your daily life.
        </p>

        <div className="hero-actions">
          <a href="#portfolio" className="btn-primary">
            <span>View Our Work</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#contact" className="btn-outline">
            Book a Consultation
          </a>
        </div>
      </div>

      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
};

export default Hero;
