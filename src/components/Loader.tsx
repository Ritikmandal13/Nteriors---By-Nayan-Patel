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
        {'INSPIRATION'.split('').map((char, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.05}s` }}>
            {char}
          </span>
        ))}
      </div>
      <div className="loader-bar" />
    </div>
  );
};

export default Loader;
