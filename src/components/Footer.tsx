import type { FC } from 'react';

const Footer: FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" style={{ padding: '4rem 0 3rem 0' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        
        {/* Brand logo at the center */}
        <a href="#" className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <img src="/assets/logo.png" alt="Nteriors - By Nayan Patel" className="nav-brand-logo" />
          <div className="nav-brand-text">
            Nteriors
            <span>By Nayan Patel</span>
          </div>
        </a>

        {/* Lifestyle brand motto */}
        <p style={{ 
          fontFamily: 'var(--font-accent)', 
          fontSize: '1.1rem', 
          color: 'var(--color-text-muted)', 
          textAlign: 'center',
          maxWidth: '500px',
          margin: '0 auto',
          lineHeight: '1.6',
          fontStyle: 'italic'
        }}>
          &ldquo;We don't just design spaces, we craft bespoke lifestyles.&rdquo;
        </p>

        {/* Contact info */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '3rem',
          flexWrap: 'wrap',
          fontSize: '0.75rem',
          color: 'var(--color-text-muted)',
          fontFamily: 'var(--font-body)',
          letterSpacing: '0.03em',
          lineHeight: '1.8',
          textAlign: 'center'
        }}>
          <div>
            <div style={{ color: 'var(--color-gold)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem', fontWeight: 500 }}>Address</div>
            LIT Rd, Marartoli, Ram Nagar,<br />
            Nagpur, Maharashtra 440033
          </div>
          <div>
            <div style={{ color: 'var(--color-gold)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem', fontWeight: 500 }}>Phone</div>
            <a href="tel:+918999793397" style={{ color: 'var(--color-text-muted)', transition: 'color 0.3s' }}>+91 89997 93397</a>
          </div>
          <div>
            <div style={{ color: 'var(--color-gold)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.4rem', fontWeight: 500 }}>Hours</div>
            Mon — Sat, 10 AM — 5 PM
          </div>
        </div>

        {/* Separator line */}
        <div style={{ width: '80px', height: '1px', background: 'var(--color-border)' }} />

        {/* Bottom details */}
        <div style={{ 
          width: '100%',
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '1rem',
          fontSize: '0.7rem',
          color: 'var(--color-text-dim)',
          letterSpacing: '0.05em',
          fontFamily: 'var(--font-body)'
        }}>
          <div>
            &copy; {year} Nteriors - By Nayan Patel. All rights reserved.
          </div>
          <div>
            Designed with ♥ in Nagpur, Maharashtra
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
