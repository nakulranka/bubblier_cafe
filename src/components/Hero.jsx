import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IMAGES = [
  '/images/carbon_1.jpg',
  '/images/carbon_2.jpg',
  '/images/carbon_3.jpg',
  '/images/carbon_4.jpg',
];

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setImgIdx((i) => (i + 1) % IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="hero">
      {/* Parallax background */}
      <div
        className="hero__bg"
        style={{ transform: `translate3d(0, ${scrollY * 0.35}px, 0)` }}
      >
        <AnimatePresence>
          <motion.img
            key={imgIdx}
            src={IMAGES[imgIdx]}
            alt="Carbon — Premium Café & Coffee Bar, Jaipur"
            fetchpriority="high"
            decoding="async"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>

      <div className="hero__overlay"></div>
      <div className="hero__grain"></div>

      {/* Floating decorative elements */}
      <span className="hero__float hero__float--1"></span>
      <span className="hero__float hero__float--2"></span>
      <span className="hero__float hero__float--3"></span>
      <span className="hero__float hero__float--4"></span>

      {/* Content */}
      <div
        className="hero__content"
        style={{ transform: `translate3d(0, ${scrollY * 0.1}px, 0)` }}
      >
        <div className="hero__tagline">C Scheme · Jaipur</div>

        <h1 className="hero__title">
          Fuel Your<br /><em>Carbon</em> Soul
        </h1>

        <p className="hero__subtitle">
          Specialty espresso · Craft cocktails · Artisanal cuisine<br />
          Open 9am — 11:45pm daily
        </p>

        <div className="hero__actions">
          <a href="#about" className="btn btn--primary">
            Our Story
          </a>
          <a href="#visit" className="btn btn--outline">
            Visit Us
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero__scroll">
        <div className="hero__scroll-text">Scroll to explore</div>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  );
}
