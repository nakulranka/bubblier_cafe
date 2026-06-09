import { useScrollReveal } from '../hooks/useParallax';

const reviews = [
  {
    stars: 5,
    text: 'Carbon has the best coffee in Jaipur, hands down. The Black Carbon Latte with activated charcoal is mind-blowing. The dark ambiance is perfect for evening chill sessions.',
    author: 'Ananya R.',
    source: 'Zomato Review',
  },
  {
    stars: 5,
    text: 'The Vietnamese Cold Brew is exceptional and the interior is so aesthetic — perfect for Instagram! Staff is super friendly and knowledgeable about their coffee.',
    author: 'Karan M.',
    source: 'Google Review',
  },
  {
    stars: 4,
    text: 'Love the moody vibe of this place. The Lotus Biscoff Affogato was heavenly and the mocktails are surprisingly good. Great for date nights!',
    author: 'Priya S.',
    source: 'Zomato Review',
  },
  {
    stars: 5,
    text: 'Carbon has become our go-to spot in C Scheme. The espresso is strong and rich, and the Caramel Macchiato is perfection. The industrial decor is so cool!',
    author: 'Arjun T.',
    source: 'Google Review',
  },
  {
    stars: 5,
    text: 'The Sky Mint Latte is unlike anything I\'ve tried — blue tea with cold brew! Amazing concept. The ambiance makes you want to stay for hours.',
    author: 'Meera D.',
    source: 'Zomato Review',
  },
  {
    stars: 4,
    text: 'Great place for coffee lovers. The V60 pour-over is expertly made and the Woody Brew is a unique creation. Premium feel without the pretentiousness.',
    author: 'Vikram P.',
    source: 'Google Review',
  },
];

export default function Testimonials() {
  const { ref: headerRef, isVisible: headerVis } = useScrollReveal(0.1);
  const { ref: gridRef, isVisible: gridVis } = useScrollReveal(0.05);

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__container">
        <div
          ref={headerRef}
          className={`testimonials__header reveal ${headerVis ? 'visible' : ''}`}
        >
          <span className="section-label">Reviews</span>
          <h2 className="section-title">
            What Our Guests <em>Say</em>
          </h2>
        </div>

        <div
          ref={gridRef}
          className={`testimonials__grid reveal ${gridVis ? 'visible' : ''}`}
        >
          {reviews.map((review, i) => (
            <div
              key={i}
              className="testimonial-card"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="testimonial-card__stars">
                {Array.from({ length: review.stars }, (_, j) => (
                  <span key={j}>★</span>
                ))}
                {Array.from({ length: 5 - review.stars }, (_, j) => (
                  <span key={`e${j}`} style={{ opacity: 0.2 }}>★</span>
                ))}
              </div>
              <p className="testimonial-card__text">"{review.text}"</p>
              <div className="testimonial-card__author">{review.author}</div>
              <div className="testimonial-card__source">{review.source}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
