import React from 'react';

export default function ZomatoImagesGrid() {
  const images = [
    { num: 1, src: '/images/zomato_img_1.webp' },
    { num: 2, src: '/images/zomato_img_2.webp' },
    { num: 3, src: '/images/zomato_img_3.webp' },
    { num: 4, src: '/images/zomato_img_4.webp' },
    { num: 5, src: '/images/zomato_img_5.webp' },
    { num: 6, src: '/images/zomato_img_6.webp' },
    { num: 7, src: '/images/zomato_img_7.webp' },
    { num: 8, src: '/images/zomato_img_8.webp' },
    { num: 9, src: '/images/zomato_img_9.webp' },
    { num: 10, src: '/images/zomato_img_10.webp', label: 'Menu Page 1' },
    { num: 11, src: '/images/zomato_img_11.webp', label: 'Menu Page 2' },
  ];

  return (
    <section className="section" style={{ backgroundColor: '#1B1210', borderTop: '2px solid var(--coral)', padding: '4rem 2rem' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: '#FFF9F2', marginBottom: '1rem', textAlign: 'center' }}>
          Real Zomato Photos Review Gallery
        </h2>
        <p style={{ color: 'rgba(255,249,242,0.6)', textAlign: 'center', marginBottom: '3rem', fontSize: '1.1rem' }}>
          These are the real photos downloaded from Bubblier's Zomato listing. Please look at them below and tell us which numbers should go to which section of the website!
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {images.map((img) => (
            <div key={img.num} style={{ backgroundColor: '#2C2220', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(232,107,90,0.2)', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
              <h3 style={{ color: 'var(--coral)', marginBottom: '0.5rem', fontFamily: 'var(--font-accent)', fontSize: '1.2rem' }}>
                Photo #{img.num} {img.label ? `(${img.label})` : ''}
              </h3>
              <div style={{ width: '100%', height: '220px', overflow: 'hidden', borderRadius: '8px' }}>
                <img src={img.src} alt={`Zomato ${img.num}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" decoding="async" />
              </div>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,249,242,0.4)', marginTop: '0.5rem', wordBreak: 'break-all' }}>
                {img.src}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
