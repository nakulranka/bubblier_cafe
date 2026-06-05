import { useEffect, useState } from 'react';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setProgress(60), 200);
    const timer2 = setTimeout(() => setProgress(100), 1200);
    const timer3 = setTimeout(() => setHidden(true), 2000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <div className={`preloader ${hidden ? 'hidden' : ''}`}>
      <div className="preloader__logo">
        bubblier<span className="preloader__dot"></span>
      </div>
      <div className="preloader__bar">
        <div className="preloader__bar-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
