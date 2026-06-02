import type { FC } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const Philosophy: FC = () => {
  const ref = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="philosophy">
      <div className="container">
        <div className="philosophy-content reveal" ref={ref}>
          <div className="section-label" style={{ justifyContent: 'center' }}>
            Our Philosophy
          </div>
          <blockquote className="philosophy-quote">
            &ldquo;Design is not just what it looks like and feels like.
            Design is <em>how it works</em> — how it makes you feel when
            you walk through the door, how it transforms your mornings,
            and how it cradles your evenings.&rdquo;
          </blockquote>
          <div className="philosophy-author">
            <div className="philosophy-author-line" />
            <div className="philosophy-author-name">
              Prarthana Nangia, Founder
            </div>
            <div className="philosophy-author-line" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
