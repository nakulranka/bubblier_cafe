import { useScrollReveal } from '../hooks/useParallax';

export default function About() {
  const { ref: imgRef, isVisible: imgVis } = useScrollReveal(0.15);
  const { ref: textRef, isVisible: textVis } = useScrollReveal(0.1);

  return (
    <section className="about" id="about">
      <div className="about__container">
        {/* Image side */}
        <div
          ref={imgRef}
          className={`about__image-wrapper reveal-left ${imgVis ? 'visible' : ''}`}
        >
          <img
            src="/images/carbon_2.jpg"
            alt="Carbon café interior — dark industrial-chic ambiance"
            loading="lazy"
            decoding="async"
          />
          <div className="about__image-accent"></div>
        </div>

        {/* Content side */}
        <div
          ref={textRef}
          className={`about__content reveal-right ${textVis ? 'visible' : ''}`}
        >
          <span className="section-label">Our Story</span>

          <h2 className="section-title">
            Where Coffee<br />Meets <em>Culture</em>
          </h2>

          <p className="about__text">
            Nestled in the heart of C Scheme, Jaipur, Carbon is more than just a café —
            it's an experience. With its dark, industrial-chic interiors and warm amber 
            lighting, every visit feels like stepping into a world where artisanal coffee
            culture meets contemporary sophistication.
          </p>

          <p className="about__text">
            Our menu is a curated journey through specialty espresso drinks, handcrafted 
            cocktails, fresh Italian bites, and continental delights. Whether you're here 
            for a morning cold brew, an afternoon latte, or evening cocktails — Carbon 
            is the perfect backdrop for every moment.
          </p>

          <div className="about__stats">
            <div className="about__stat">
              <span className="about__stat-number">4.1</span>
              <span className="about__stat-label">★ Rating</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">1108+</span>
              <span className="about__stat-label">Reviews</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">50+</span>
              <span className="about__stat-label">Drinks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
