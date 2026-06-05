import { useEffect, useRef, useState } from 'react';

export default function ParallaxBanner({ image, quote, author }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (ref.current) {
            const rect = ref.current.getBoundingClientRect();
            const viewH = window.innerHeight;
            const progress = (viewH - rect.top) / (viewH + rect.height);
            const clamped = Math.max(0, Math.min(1, progress));
            setOffset((clamped - 0.5) * rect.height * 0.35);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="parallax-banner" ref={ref}>
      <div className="parallax-banner__bg">
        <img
          src={image}
          alt={author}
          style={{ transform: `translate3d(0, ${offset}px, 0)` }}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="parallax-banner__overlay"></div>
      <div className="parallax-banner__content">
        <blockquote className="parallax-banner__quote">"{quote}"</blockquote>
        <div className="parallax-banner__author">— {author}</div>
      </div>
    </section>
  );
}
