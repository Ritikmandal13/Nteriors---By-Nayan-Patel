import { useState, useCallback, type FC } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PortfolioImage {
  src: string;
  alt: string;
  title: string;
  category: string;
}

const portfolioImages: PortfolioImage[] = [
  {
    src: '/assets/img4.jpg',
    alt: 'Modern living room with designer furniture',
    title: 'The Nangia Residence',
    category: 'Living Room',
  },
  {
    src: '/assets/img5.jpg',
    alt: 'Contemporary luxury apartment',
    title: 'Skyline Penthouse',
    category: 'Penthouse',
  },
  {
    src: '/assets/img2.jpg',
    alt: 'Elegant bedroom interior',
    title: 'Serene Retreat',
    category: 'Bedroom Suite',
  },
  {
    src: '/assets/img7.jpg',
    alt: 'Designer bar and entertainment area',
    title: 'The Aqua Lounge',
    category: 'Entertainment',
  },
  {
    src: '/assets/img8.jpg',
    alt: 'Luxury dining space',
    title: 'Grand Dining Hall',
    category: 'Dining',
  },
  {
    src: '/assets/img9.jpg',
    alt: 'Contemporary office design',
    title: 'Executive Studio',
    category: 'Office',
  },
  {
    src: '/assets/img10.jpg',
    alt: 'Premium bedroom with custom wardrobes',
    title: 'Ivory Suite',
    category: 'Master Bedroom',
  },
];

const Portfolio: FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const headerRef = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  const openLightbox = useCallback((index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % portfolioImages.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + portfolioImages.length) % portfolioImages.length
    );
  }, []);

  return (
    <>
      <section className="portfolio" id="portfolio">
        <div className="container">
          <div className="portfolio-header reveal" ref={headerRef}>
            <div>
              <div className="section-label">Our Portfolio</div>
              <h2 className="section-title">
                Spaces That <em>Inspire</em>
              </h2>
            </div>
            <div className="portfolio-header-right">
              <p className="section-desc">
                A curated selection of our finest work —<br />
                each project a testament to bespoke luxury.
              </p>
            </div>
          </div>

          <div className="portfolio-grid">
            {portfolioImages.map((img, index) => (
              <PortfolioItem
                key={index}
                image={img}
                index={index}
                onClick={() => openLightbox(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <div
        className={`lightbox ${lightboxOpen ? 'active' : ''}`}
        onClick={closeLightbox}
      >
        <img
          className="lightbox-img"
          src={portfolioImages[currentIndex]?.src}
          alt={portfolioImages[currentIndex]?.alt}
          onClick={(e) => e.stopPropagation()}
        />
        <button
          className="lightbox-close"
          onClick={closeLightbox}
          aria-label="Close lightbox"
        >
          ✕
        </button>
        <button
          className="lightbox-nav lightbox-prev"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous image"
        >
          ‹
        </button>
        <button
          className="lightbox-nav lightbox-next"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next image"
        >
          ›
        </button>
      </div>
    </>
  );
};

interface PortfolioItemProps {
  image: PortfolioImage;
  index: number;
  onClick: () => void;
}

const PortfolioItem: FC<PortfolioItemProps> = ({ image, index, onClick }) => {
  const ref = useScrollReveal<HTMLDivElement>({ delay: index * 100, threshold: 0.1 });

  return (
    <div className="portfolio-item reveal-scale" ref={ref} onClick={onClick}>
      <img src={image.src} alt={image.alt} loading="lazy" />
      <div className="portfolio-item-overlay">
        <div className="portfolio-item-info">
          <h3>{image.title}</h3>
          <p>{image.category}</p>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
