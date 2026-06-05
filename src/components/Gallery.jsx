import { useEffect, useRef, useState, useCallback } from 'react';
import { useScrollReveal } from '../hooks/useParallax';

const galleryItems = [
  { src: '/images/zomato_img_2.webp', label: 'Terrace Vibes' },
  { src: '/images/zomato_img_4.webp', label: 'Cozy Interiors' },
  { src: '/images/zomato_img_3.webp', label: 'Aesthetic Corners' },
  { src: '/images/zomato_img_6.webp', label: 'Bubble Tea Bar' },
  { src: '/images/zomato_img_5.webp', label: 'Handcrafted Boba' },
  { src: '/images/zomato_img_7.webp', label: 'Fresh Brewed' },
  { src: '/images/zomato_img_8.webp', label: 'Gourmet Delights' },
  { src: '/images/zomato_img_9.webp', label: 'Cafe Ambiance' },
  { src: '/images/zomato_img_1.webp', label: 'Signature Drinks' },
];

function GalleryCard({ item, index, parentVisible }) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!parentVisible) return;
    const delay = index * 160;
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [parentVisible, index]);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cardRef.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(20px)`;
      cardRef.current.style.transition = 'transform 0.1s ease-out, box-shadow 0.3s ease, opacity 0.9s';
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = '';
      cardRef.current.style.transition = 'transform 0.7s cubic-bezier(0.16,1,0.3,1), box-shadow 0.6s, opacity 0.9s';
    }
  }, []);

  return (
    <div
      ref={cardRef}
      className={`gallery__item ${visible ? 'visible' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <img src={item.src} alt={item.label} loading="lazy" decoding="async" />
      <div className="gallery__item-overlay">
        <span className="gallery__item-label">{item.label}</span>
      </div>
    </div>
  );
}

export default function Gallery() {
  const { ref: headerRef, isVisible: headerVis } = useScrollReveal(0.1);
  const { ref: gridRef, isVisible: gridVis } = useScrollReveal(0.05);

  return (
    <section className="gallery" id="gallery">
      <div className="gallery__container">
        <div
          ref={headerRef}
          className={`gallery__header reveal ${headerVis ? 'visible' : ''}`}
        >
          <span className="section-label">Gallery</span>
          <h2 className="section-title">
            A Glimpse into <em>Bubblier</em>
          </h2>
          <p style={{
            color: 'var(--text-muted)',
            fontSize: '0.95rem',
            fontWeight: 300,
            maxWidth: 520,
            margin: '0 auto',
            lineHeight: 1.8
          }}>
            Every corner tells a story. Every cup is crafted with love.
          </p>
        </div>

        <div ref={gridRef} className="gallery__grid">
          {galleryItems.map((item, i) => (
            <GalleryCard key={i} item={item} index={i} parentVisible={gridVis} />
          ))}
        </div>
      </div>
    </section>
  );
}
