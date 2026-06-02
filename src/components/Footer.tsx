import type { FC } from 'react';

const Footer: FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" style={{ padding: '4rem 0 3rem 0' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        
        {/* Brand logo at the center */}
        <a href="#" className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="nav-brand-icon">i</div>
          <div className="nav-brand-text">
            Inspiration
            <span>The Design Avenue</span>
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
            &copy; {year} Inspiration — The Design Avenue. All rights reserved.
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
