import type { FC } from 'react';

const ImageStrip: FC = () => {
  return (
    <div className="image-strip">
      <img
        src="/assets/i1.jpg"
        alt="Panoramic view of luxury interior"
        loading="lazy"
      />
      <div className="image-strip-overlay" />
    </div>
  );
};

export default ImageStrip;
