import type { FC } from 'react';

const Footer: FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div className="nav-brand-icon">i</div>
              <div className="nav-brand-text">
                Inspiration
                <span>The Design Avenue</span>
              </div>
            </a>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem', fontFamily: 'var(--font-accent)', maxWidth: '320px' }}>
              We don't just design spaces, we craft bespoke lifestyles. 
              Nagpur's premier luxury interior design studio led by Prarthana Nangia.
            </p>
            <div className="footer-badges" style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <span className="footer-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                  <path d="M12 2a5 5 0 100 10 5 5 0 000-10zM12 14c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z" />
                </svg>
                Women-Owned Studio
              </span>
              <span className="footer-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                  <path d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                  <path d="M2.05 12h19.9M12 2.05v19.9" />
                </svg>
                LGBTQ+ Friendly
              </span>
            </div>
          </div>

          <div className="footer-col">
            <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-text)', marginBottom: '1.5rem' }}>
              Quick Links
            </h4>
            <div className="footer-links" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a href="#about" style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', transition: 'color var(--transition-base)' }}>About Our Studio</a>
              <a href="#services" style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', transition: 'color var(--transition-base)' }}>Design Services</a>
              <a href="#portfolio" style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', transition: 'color var(--transition-base)' }}>Our Portfolio</a>
              <a href="#process" style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', transition: 'color var(--transition-base)' }}>Our Process</a>
            </div>
          </div>

          <div className="footer-col">
            <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-text)', marginBottom: '1.5rem' }}>
              Contact Info
            </h4>
            <div className="footer-contact-item" style={{ marginBottom: '1.25rem' }}>
              <div className="footer-contact-label" style={{ fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '0.35rem' }}>
                Address
              </div>
              <div className="footer-contact-value" style={{ fontSize: '0.85rem', fontWeight: 300, color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                Floor 1, Indian Mutual Fund Building,<br />
                Mount Road, Sadar, Nagpur, Maharashtra - 440001
              </div>
            </div>
            <div className="footer-contact-item" style={{ marginBottom: '1.25rem' }}>
              <div className="footer-contact-label" style={{ fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '0.35rem' }}>
                Call Us
              </div>
              <div className="footer-contact-value" style={{ fontSize: '0.85rem', fontWeight: 300, color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                <a href="tel:+919890889334" style={{ transition: 'color var(--transition-base)' }}>+91 98908 89334</a>
              </div>
            </div>
            <div className="footer-contact-item">
              <div className="footer-contact-label" style={{ fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '0.35rem' }}>
                Email
              </div>
              <div className="footer-contact-value" style={{ fontSize: '0.85rem', fontWeight: 300, color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
                <a href="mailto:hello@inspirationdesign.in" style={{ transition: 'color var(--transition-base)' }}>hello@inspirationdesign.in</a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom" style={{ borderTop: '1px solid var(--color-border)', marginTop: '4rem', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="footer-copy" style={{ fontSize: '0.7rem', color: 'var(--color-text-dim)', letterSpacing: '0.05em' }}>
            &copy; {year} Inspiration — The Design Avenue. All rights reserved.
          </div>
          <div className="footer-designed" style={{ fontSize: '0.7rem', color: 'var(--color-text-dim)', letterSpacing: '0.05em' }}>
            Designed with ♥ in Nagpur, Maharashtra
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
