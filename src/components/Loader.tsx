import { useEffect, useState, type FC } from 'react';

const Loader: FC = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHidden(true);
      document.body.classList.add('loaded');
    }, 2400);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className={`loader ${hidden ? 'hidden' : ''}`}>
      <div className="loader-logo">
        <img
          src="/assets/logo.png"
          alt="Nteriors - By Nayan Patel"
          className="loader-logo-img"
        />
        <div className="loader-title">
          {'NTERIORS'.split('').map((char, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.05}s` }}>
              {char}
            </span>
          ))}
        </div>
        <div className="loader-subtitle">
          {'BY NAYAN PATEL'.split('').map((char, i) => (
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
