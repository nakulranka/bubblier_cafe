import { useScrollReveal } from '../hooks/useParallax';

const reviews = [
  {
    stars: 5,
    text: 'The Thai milk tea with tapioca boba is absolutely perfect — creamy, sweet, and so refreshing. The terrace vibe is amazing for evening hangouts!',
    author: 'Priya S.',
    source: 'Zomato Review',
  },
  {
    stars: 5,
    text: 'Best bubble tea in Jaipur, no contest. The Taro milk tea is heavenly and the Nutella croissant melts in your mouth. Coming back every week!',
    author: 'Rahul K.',
    source: 'Google Review',
  },
  {
    stars: 4,
    text: 'Loved the mango green tea with popping boba — so fun to drink! The open-faced bagels are a nice surprise too. Great menu variety.',
    author: 'Sneha M.',
    source: 'Zomato Review',
  },
  {
    stars: 5,
    text: 'Bubblier has become our go-to spot in Vaishali Nagar. The matcha milk tea is on point and the pancakes are fluffy perfection!',
    author: 'Arjun T.',
    source: 'Google Review',
  },
  {
    stars: 5,
    text: 'The brown sugar milk tea alone is worth the visit. Beautiful terrace setup and the staff is super friendly. Perfect for date nights!',
    author: 'Isha D.',
    source: 'Zomato Review',
  },
  {
    stars: 4,
    text: 'Great place for a chill afternoon. The caramel frappe is smooth, the espresso is strong, and the croissants are always fresh. Love it here!',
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
