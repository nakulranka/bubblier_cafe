import { useEffect, useRef, useState, useCallback } from 'react';

/* ──────────────────────────────────────────
   useParallax — smooth scroll-based offset
   ────────────────────────────────────────── */
export function useParallax(speed = 0.3) {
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
            setOffset((clamped - 0.5) * rect.height * speed);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [speed]);

  return { ref, offset };
}

/* ──────────────────────────────────────────
   useMouseTilt — 3D card tilt effect
   ────────────────────────────────────────── */
export function useMouseTilt(intensity = 12) {
  const ref = useRef(null);
  const frameRef = useRef(null);
  const [style, setStyle] = useState({});

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setStyle({
        transform: `perspective(900px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) translateZ(20px)`,
        transition: 'transform 0.08s ease-out',
        willChange: 'transform',
      });
    });
  }, [intensity]);

  const handleMouseLeave = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    setStyle({
      transform: 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0px)',
      transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
      willChange: 'transform',
    });
  }, []);

  return { ref, style, handleMouseMove, handleMouseLeave };
}

/* ──────────────────────────────────────────
   useScrollReveal — IntersectionObserver
   Adds `reveal` class initially, then `visible`
   when element enters viewport. Never removes.
   ────────────────────────────────────────── */
export function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

/* ──────────────────────────────────────────
   useNavbarScroll — track scroll position
   ────────────────────────────────────────── */
export function useNavbarScroll() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return scrolled;
}
