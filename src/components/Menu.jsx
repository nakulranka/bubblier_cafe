import { useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* ═══════════════════════════════════════
   CARBON FULL MENU DATA
   Sourced from actual menu screenshots
   ═══════════════════════════════════════ */

const menuData = {
  'Coffee': {
    subcategories: [
      {
        title: 'Espresso Bar',
        subtitle: 'Hot / Cold',
        items: [
          { name: 'Espresso', hot: 90, cold: 110 },
          { name: 'Cappuccino', hot: 130, cold: null },
          { name: 'Cafe Latte', hot: 150, cold: 170 },
          { name: 'Spanish Latte', hot: 190, cold: 210 },
          { name: 'Cafe Mocha', hot: 160, cold: 180 },
          { name: 'Americano', hot: 110, cold: 130 },
          { name: 'Irish Coffee', hot: 150, cold: null },
          { name: 'Classic Macchiato', hot: 140, cold: 160 },
          { name: 'Caramel Macchiato', hot: 170, cold: 190 },
          { name: 'Cortado', hot: 110, cold: null },
          { name: 'Piccolo', hot: 110, cold: null },
          { name: 'Flat White', hot: 120, cold: null },
          { name: 'Affogato', hot: null, cold: 180 },
          { name: 'Lotus Biscoff Affogato', hot: null, cold: 320 },
          { name: 'Classic Frappe', hot: null, cold: 210 },
          { name: 'Vietnamese Cold Brew', hot: null, cold: 260 },
          { name: 'Espresso Tonic', hot: null, cold: 180 },
          { name: 'Espresso Orange', hot: null, cold: 170 },
        ],
      },
      {
        title: 'Manual Bar',
        subtitle: 'Hot / Cold',
        items: [
          { name: 'Original Cold Brew', hot: null, cold: 190 },
          { name: 'Whiskey Barrel Cold Brew', hot: null, cold: 220 },
          { name: 'Iced Drip', hot: null, cold: 160 },
          { name: 'V60', hot: 150, cold: 160 },
          { name: 'French Press', hot: 150, cold: null },
          { name: 'Aeropress', hot: 150, cold: 160 },
        ],
      },
      {
        title: 'Mixology with Coffee',
        items: [
          { name: 'Carbon Ginger Brew', price: 180, desc: 'fresh ginger juice, mint leaves, lime, original cold brew' },
          { name: 'Carbon Toddy (served hot)', price: 240, desc: 'whiskey barrel cold brew, cinnamon, lime, honey' },
          { name: 'Orange & Passion Fruit Aerocano', price: 210, desc: 'orange juice, passion fruit concoction, espresso' },
          { name: 'Cold Brew Honey Lime', price: 160, desc: 'original cold brew, honey, lime juice, ice' },
          { name: 'Mocha Cream Cheese', price: 250, desc: 'chocolate compound, espresso shot, milk, ice cream' },
          { name: 'Sky Mint Latte', price: 240, desc: 'blue tea, milk, ice, mint leaves' },
          { name: 'Black Carbon Latte', price: 240, desc: 'espresso shot, honey, milk, ice, activated charcoal' },
          { name: 'Lavender & Rose Latte', price: 220, desc: 'lavender extract, rose water, original cold brew, ice, milk' },
          { name: 'Woody Brew', price: 220, desc: 'orange juice, elderflower, cinnamon, cardamom, original cold brew' },
          { name: 'Litchi Cinnamon Espresso', price: 240, desc: 'espresso shot, litchi juice, smoked cinnamon concoction, ice' },
        ],
      },
    ],
  },
  'Beverages': {
    subcategories: [
      {
        title: 'Shakes',
        items: [
          { name: 'Oreo Shake', price: 190 },
          { name: 'Kitkat Shake', price: 210 },
          { name: 'Brownie Shake', price: 240 },
          { name: 'Strawberry Chocolate Shake', price: 220 },
          { name: 'Lotus Biscoff Shake', price: 300 },
          { name: 'Avocado Rose', price: 350 },
        ],
      },
      {
        title: 'Hot Picks',
        items: [
          { name: 'Hot Chocolate', price: 220 },
          { name: 'Hot Nutella', price: 240 },
          { name: 'Green Tea', price: 110 },
        ],
      },
      {
        title: 'Mocktails',
        items: [
          { name: 'Pink Carbon', price: 200 },
          { name: 'Spicy Tangy', price: 200, desc: 'orange juice, tabasco, mint leaves, house spices' },
          { name: 'Virgin Mojito', price: 170, desc: 'Ask for flavour: Strawberry, Mix berry' },
          { name: 'Fresh Lime Water Sweet/ Salted', price: 130 },
        ],
      },
      {
        title: 'Iced Tea',
        items: [
          { name: 'Classic Iced Tea', price: 170, desc: 'Ask for flavour: Lemon, Peach, Strawberry' },
        ],
      },
      {
        title: 'Quenchers',
        items: [
          { name: 'Seasonal Fresh Juice', price: 180 },
          { name: 'Tonic Water', price: 120 },
          { name: 'Ginger Ale', price: 120 },
          { name: 'Coke', price: 120 },
          { name: 'Diet Coke', price: 130 },
          { name: 'Packaged Drinking Water', price: 'MRP' },
        ],
      },
      {
        title: 'Energy Zone',
        items: [
          { name: 'Red Bull Iced Tea', price: 240 },
          { name: 'Red Bull Energy Drink', price: 180 },
          { name: 'Red Bull Sugarfree', price: 180 },
          { name: 'Red Bull Yellow Edition', price: 180 },
        ],
      },
    ],
  },
  'Food': {
    subcategories: [
      {
        title: 'Croffles',
        items: [
          { name: 'Herbeese', price: 250, desc: 'spiced oregano, cherry tomato & garlic confit, cheese spread, lettuce' },
          { name: 'From Lebanon with Love', price: 240, desc: 'muhammara, fattoush, pickled veg, lettuce, zattar' },
          { name: 'Chilli Street', price: 250, desc: 'harissa mayo, zucchini, caramelised onion, feta, chilli' },
          { name: 'Hazespresso (sweet)', price: 280, desc: 'hazelnut, mascarpone, espresso, vanilla ice cream, caramel sauce' },
          { name: 'Berryfair (sweet)', price: 250, desc: 'glazed berries, toasted nuts, vanilla ice cream' },
        ],
      },
      {
        title: 'Bagels',
        subtitle: '(open it up)',
        items: [
          { name: 'Holy Guacamole', price: 280, desc: 'avocado, onions, lime, cilantro, chilli' },
          { name: 'Mexican Wave', price: 270, desc: 'corn, peppers, onions, kidney beans' },
          { name: 'Umami Express', price: 270, desc: 'mushroom, onions, pok choy, soy, sesame' },
          { name: 'Sunkissed Tomato', price: 260, desc: 'dehydrated tomato pestle, paprika, sundried tomatoes, caramelised onions' },
          { name: 'Bagel For You!', price: 120, desc: 'Choose your bagel bread: multigrain/ charcoal | Choose your spread: kimchi & sweet chilli spread/ muhammara/ blueberry shmear & dark chocolate/ harrisa mayo/ tomato pestle with nuts & salsa' },
        ],
      },
      {
        title: 'Vegan',
        items: [
          { name: 'Avocado & Quinoa Salad', price: 310, desc: 'quinoa, carrot, spinach, avocado, mustard dressing' },
          { name: 'Zoodle with Vegan Cheese & Pesto Salad', price: 290, desc: 'zucchini noodles, vegan cheddar, vegan pesto' },
          { name: 'Decked Up Sandwich', price: 260, desc: 'roasted zucchini, peppers, caramelised onions, cashew mayo' },
        ],
      },
      {
        title: 'The Healthy Approach',
        items: [
          { name: 'Tri Quinoa Salad & Apple', price: 300, desc: 'quinoa, apples, walnuts, honey, pomegranate' },
          { name: 'Cut the Carb', price: 270, desc: 'lettuce, cucumber, bell peppers, orange segments, orange reduction, toasted seeds' },
          { name: 'Purple Cabbage & Spicy Corn Cups', price: 250, desc: 'purple cabbage, corn salsa, tabasco, jalapeno' },
          { name: 'Burrata Caprese', price: 380, desc: 'burrata, tomatoes, basil, black pepper, pesto, balsamic glaze toasted sunflower seeds' },
        ],
      },
    ],
  },
  'Add Ons': {
    subcategories: [
      {
        title: 'Customise Your Drink',
        items: [
          { name: 'Vanilla / Caramel / Hazelnut / Irish Syrup', price: 50 },
          { name: 'Whipped Cream', price: 80 },
          { name: 'Non-Dairy Milk (Almond / Soya / Oats)', price: 80 },
        ],
      },
    ],
  },
};

const TABS = Object.keys(menuData);

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

const panel = {
  hidden: { y: '100%', opacity: 0.5 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', damping: 30, stiffness: 300, mass: 0.8 },
  },
  exit: {
    y: '100%',
    opacity: 0,
    transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
  },
};

function PriceTag({ item }) {
  // Hot/Cold dual pricing
  if (item.hot !== undefined && item.cold !== undefined) {
    return (
      <span className="menu-overlay__price">
        {item.hot ? (
          <>
            <span className="menu-overlay__price-size">H</span> ₹{item.hot}
          </>
        ) : (
          <span style={{ opacity: 0.3 }}>—</span>
        )}
        <span className="menu-overlay__price-divider">|</span>
        {item.cold ? (
          <>
            <span className="menu-overlay__price-size">C</span> ₹{item.cold}
          </>
        ) : (
          <span style={{ opacity: 0.3 }}>—</span>
        )}
      </span>
    );
  }
  // Single price
  return (
    <span className="menu-overlay__price">
      {typeof item.price === 'string' ? item.price : `₹${item.price}`}
    </span>
  );
}

export default function MenuOverlay({ isOpen, onClose, activeTab, setActiveTab }) {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  const currentMenu = menuData[TABS[activeTab]];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="menu-overlay"
          variants={backdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop click to close */}
          <div className="menu-overlay__backdrop" onClick={onClose} />

          {/* Panel */}
          <motion.div
            className="menu-overlay__panel"
            variants={panel}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            {/* Header */}
            <div className="menu-overlay__header">
              <div className="menu-overlay__header-top">
                <h2 className="menu-overlay__title">Our Menu</h2>
                <button
                  className="menu-overlay__close"
                  onClick={onClose}
                  aria-label="Close menu"
                  type="button"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Category tabs */}
              <div className="menu-overlay__tabs">
                {TABS.map((tab, i) => (
                  <button
                    key={tab}
                    className={`menu-overlay__tab ${activeTab === i ? 'menu-overlay__tab--active' : ''}`}
                    onClick={() => setActiveTab(i)}
                    type="button"
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable content */}
            <div className="menu-overlay__scroll" key={TABS[activeTab]}>
              {currentMenu.subcategories.map((sub, si) => (
                <motion.div
                  key={sub.title}
                  className="menu-overlay__category"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: si * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="menu-overlay__category-title">{sub.title}</h3>
                  {sub.subtitle && (
                    <p className="menu-overlay__category-subtitle">{sub.subtitle}</p>
                  )}

                  <div className="menu-overlay__items">
                    {sub.items.map((item) => (
                      <div key={item.name} className="menu-overlay__item">
                        <div style={{ flexShrink: 0 }}>
                          <span className="menu-overlay__item-name">{item.name}</span>
                          {item.desc && (
                            <div className="menu-overlay__item-desc">{item.desc}</div>
                          )}
                        </div>
                        <span className="menu-overlay__item-dots"></span>
                        <PriceTag item={item} />
                      </div>
                    ))}
                  </div>

                  {sub.note && (
                    <p className="menu-overlay__note">{sub.note}</p>
                  )}

                  {si < currentMenu.subcategories.length - 1 && (
                    <div className="menu-overlay__divider" />
                  )}
                </motion.div>
              ))}

              <div className="menu-overlay__footer-note">
                <p>Govt. taxes as applicable | Please mention your dietary restrictions</p>
                <p>₹1,500 for two (approx.)</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
