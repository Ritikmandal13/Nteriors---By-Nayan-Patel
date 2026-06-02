import type { FC } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';

const About: FC = () => {
  const sectionRef = useScrollReveal<HTMLElement>({ threshold: 0.1 });
  const imgRef = useScrollReveal<HTMLDivElement>({ delay: 200 });
  const contentRef = useScrollReveal<HTMLDivElement>({ delay: 400 });

  const { count: projectCount, ref: statRef1 } = useCountUp(150, 2000);
  const { count: yearCount, ref: statRef2 } = useCountUp(12, 2000);
  const { count: clientCount, ref: statRef3 } = useCountUp(98, 2000);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-grid">
          <div className="about-images reveal" ref={imgRef}>
            <div className="about-img-main">
              <img
                src="/assets/img3.jpg"
                alt="Luxury living space designed by Inspiration"
                loading="lazy"
              />
            </div>
            <div className="about-img-accent">
              <img
                src="/assets/img6.jpg"
                alt="Premium interior details"
                loading="lazy"
              />
            </div>
            <div className="about-experience">
              <div className="number">12+</div>
              <div className="label">Years of Excellence</div>
            </div>
          </div>

          <div className="about-content reveal" ref={contentRef}>
            <div className="section-label">Our Story</div>
            <h2 className="section-title">
              Designing <em>Lifestyles,</em><br />
              Not Just Interiors
            </h2>
            <p className="about-text">
              At Inspiration — The Design Avenue, we believe that design transcends aesthetics. 
              Led by the visionary Prarthana Nangia, our studio in the heart of Nagpur has been 
              transforming spaces into living experiences for over a decade.
            </p>
            <p className="about-text">
              Every project begins with understanding how you live, what inspires you, and the 
              lifestyle you aspire to. From opulent residences to sophisticated commercial spaces, 
              we craft environments that resonate with your unique identity — blending luxury 
              materials, bespoke craftsmanship, and timeless elegance.
            </p>

            <div className="about-stats">
              <div className="stat" ref={statRef1 as React.RefObject<HTMLDivElement>}>
                <div className="stat-number">{projectCount}+</div>
                <div className="stat-label">Projects Delivered</div>
              </div>
              <div className="stat" ref={statRef2 as React.RefObject<HTMLDivElement>}>
                <div className="stat-number">{yearCount}+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat" ref={statRef3 as React.RefObject<HTMLDivElement>}>
                <div className="stat-number">{clientCount}%</div>
                <div className="stat-label">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
