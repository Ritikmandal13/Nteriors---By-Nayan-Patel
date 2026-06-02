import type { FC } from 'react';

const marqueeItems = [
  'Luxury Interiors',
  'Bespoke Design',
  'Lifestyle Curation',
  'Turnkey Projects',
  'Residential',
  'Commercial',
  'Art & Décor',
  'Space Planning',
];

const Marquee: FC = () => {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {/* Duplicate items for seamless loop */}
        {[...marqueeItems, ...marqueeItems].map((item, index) => (
          <span className="marquee-item" key={index}>
            <em>{item}</em>
            <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
