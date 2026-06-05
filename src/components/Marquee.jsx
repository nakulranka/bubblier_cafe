export default function Marquee() {
  const items = [
    'bubblier',
    'Bubble Tea',
    'Boba',
    'Milk Tea',
    'Frappes',
    'Croissants',
    'Bagels',
    'Pancakes',
    'Matcha',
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
