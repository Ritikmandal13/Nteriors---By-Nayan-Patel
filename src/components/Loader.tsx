import { useEffect, useState, type FC } from 'react';

const Loader: FC = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loader ${hidden ? 'hidden' : ''}`}>
      <div className="loader-logo">
        <div className="loader-title">
          {'INSPIRATION'.split('').map((char, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.05}s` }}>
              {char}
            </span>
          ))}
        </div>
        <div className="loader-subtitle">
          {'THE DESIGN AVENUE'.split('').map((char, i) => (
            <span key={i} style={{ animationDelay: `${0.4 + i * 0.03}s` }}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>
      </div>
      <div className="loader-bar" />
    </div>
  );
};

export default Loader;
