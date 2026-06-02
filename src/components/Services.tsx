import type { FC } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

const services: ServiceItem[] = [
  {
    number: '01',
    title: 'Residential Design',
    description:
      'Complete home transformations that reflect your personality — from palatial villas to luxury apartments.',
  },
  {
    number: '02',
    title: 'Commercial Spaces',
    description:
      'Offices, showrooms, and hospitality venues designed to inspire productivity and leave lasting impressions.',
  },
  {
    number: '03',
    title: 'Lifestyle Curation',
    description:
      'Beyond interiors — we curate art, furniture, lighting, and accessories that define your unique lifestyle.',
  },
  {
    number: '04',
    title: 'Turnkey Solutions',
    description:
      'End-to-end project management from concept to handover, ensuring flawless execution on every detail.',
  },
];

const Services: FC = () => {
  const headerRef = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-header reveal" ref={headerRef}>
          <div className="section-label">What We Offer</div>
          <h2 className="section-title">
            Crafted with <em>Passion,</em><br />
            Delivered with Precision
          </h2>
          <p className="section-desc">
            Every space tells a story. We ensure yours speaks of elegance,
            sophistication, and the art of mindful living.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.number} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceCard: FC<{ service: ServiceItem }> = ({ service }) => {
  const ref = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div className="service-card reveal" ref={ref}>
      <div className="service-number">{service.number}</div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-desc">{service.description}</p>
      <div className="service-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 17L17 7M17 7H7M17 7V17" />
        </svg>
      </div>
    </div>
  );
};

export default Services;
