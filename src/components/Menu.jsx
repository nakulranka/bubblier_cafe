import { useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/* ═══════════════════════════════════════
   BUBBLIER FULL MENU DATA
   Sourced from actual menu screenshots
   ═══════════════════════════════════════ */

const menuData = {
  'Bubble Tea': {
    subcategories: [
      {
        title: 'Milk Teas',
        subtitle: 'Served with Tapioca Boba',
        items: [
          { name: 'Thai Milk Tea', priceR: 300, priceL: 350 },
          { name: 'Taro Milk Tea', priceR: 300, priceL: 350 },
          { name: 'Matcha Milk Tea', priceR: 300, priceL: 350 },
          { name: 'Original Milk Tea', priceR: 300, priceL: 350 },
          { name: 'Caramel Macchiato Milk Tea', priceR: 300, priceL: 350 },
          { name: 'Earl Grey Milk Tea', priceR: 300, priceL: 350 },
          { name: 'Brown Sugar Milk Tea', priceR: 330, priceL: 380 },
        ],
      },
      {
        title: 'Fruit Teas',
        items: [
          { name: 'Mango Green Tea with Mango Popping Boba', priceR: 300, priceL: 350 },
          { name: 'Lychee Green Tea with Lychee Popping Boba', priceR: 300, priceL: 350 },
          { name: 'Peach Earl Grey Tea with Peach Popping Boba', priceR: 300, priceL: 350 },
          { name: 'Passionfruit Black Tea with Passionfruit Popping Boba', priceR: 300, priceL: 350 },
        ],
      },
      {
        title: 'Smoothies',
        items: [
          { name: 'Strawberry Glaze Smoothie with Jelly', priceR: 300, priceL: 350 },
        ],
        note: 'Add Toppings (+40)',
      },
    ],
  },
  'Dining': {
    subcategories: [
      {
        title: 'Croissants',
        items: [
          { name: 'Nutella Croissant', price: 240 },
          { name: 'Cheesy Garlic Croissant', price: 220 },
        ],
      },
      {
        title: 'Open-Faced Bagels',
        items: [
          { name: 'Nutella with Fresh Strawberries', price: 290 },
          { name: 'Beetroot Hummus & Fresh Avocado', price: 290 },
          { name: 'Cucumber & Cream Cheese', price: 270 },
        ],
      },
      {
        title: 'Pancakes',
        items: [
          { name: 'Nutella & Fresh Strawberries', price: 310 },
          { name: 'Maple Syrup & Butter', price: 280 },
        ],
      },
    ],
  },
  'Drinks': {
    subcategories: [
      {
        title: 'Espresso Bar',
        items: [
          { name: 'Espresso Shot', price: '90/180' },
        ],
      },
      {
        title: 'Frappes & Blends',
        items: [
          { name: 'Classic Frappe', price: 290 },
          { name: 'Caramel Frappe', price: 290 },
        ],
      },
      {
        title: 'Specials',
        items: [
          { name: 'Caramel Affogato', price: 260 },
          { name: 'Traditional Masala Tea', price: 190 },
          { name: 'Green Tea', price: 180 },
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
  if (item.priceR && item.priceL) {
    return (
      <span className="menu-overlay__price">
        <span className="menu-overlay__price-size">R</span> ₹{item.priceR}
        <span className="menu-overlay__price-divider">|</span>
        <span className="menu-overlay__price-size">L</span> ₹{item.priceL}
      </span>
    );
  }
  return (
    <span className="menu-overlay__price">
      ₹{item.price}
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
                        <span className="menu-overlay__item-name">{item.name}</span>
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
                <p>All prices are inclusive of taxes</p>
                <p>₹800 for two (approx.)</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
