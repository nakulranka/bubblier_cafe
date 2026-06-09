export default function Marquee() {
  const items = [
    'Carbon',
    'Espresso',
    'Cold Brew',
    'Cocktails',
    'Italian',
    'Bakery',
    'Latte Art',
    'Continental',
    'Mocktails',
    'Jaipur',
  ];

  // Double the items for seamless loop
  const doubled = [...items, ...items];

  return (
    <section className="marquee-section" aria-hidden="true">
      <div className="marquee__track">
        {doubled.map((text, i) => (
          <span className="marquee__item" key={i}>
            {i % 2 === 0 ? <em>{text}</em> : text}
            <span className="marquee__dot"></span>
          </span>
        ))}
      </div>
    </section>
  );
}
