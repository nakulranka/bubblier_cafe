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
            src="/images/zomato_img_3.webp"
            alt="Bubblier café interior — cozy terrace vibes"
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
            Jaipur's Favourite<br /><em>Bubble Tea</em> Spot
          </h2>

          <p className="about__text">
            Perched on the terrace floor of Navajyoti Building in Vaishali Nagar,
            Bubblier brings the joy of handcrafted boba to the Pink City.
            From creamy Thai milk teas to refreshing fruit teas with popping boba —
            every drink is a burst of flavour.
          </p>

          <p className="about__text">
            But we're more than just bubble tea. Our kitchen serves freshly baked
            croissants, open-faced bagels with artisanal toppings, fluffy pancakes,
            and rich espresso drinks — making Bubblier the perfect spot to linger,
            laugh, and sip.
          </p>

          <div className="about__stats">
            <div className="about__stat">
              <span className="about__stat-number">3.9</span>
              <span className="about__stat-label">★ Rating</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">45+</span>
              <span className="about__stat-label">Reviews</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">20+</span>
              <span className="about__stat-label">Boba Flavours</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
