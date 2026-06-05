import { useState } from 'react';
import { useNavbarScroll } from '../hooks/useParallax';
import { AnimatePresence, motion } from 'framer-motion';

export default function Navbar({ onMenuOpen }) {
  const scrolled = useNavbarScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: 'Home', href: '#hero' },
    { label: 'Story', href: '#about' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Visit', href: '#visit' },
  ];

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <a href="#hero" className="navbar__logo" aria-label="Bubblier — Home">
          bubblier<span className="dot"></span>
        </a>

        <div className="navbar__links navbar__links--desktop">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="navbar__link">
              {l.label}
            </a>
          ))}
          <button className="navbar__cta" onClick={onMenuOpen} type="button">
            View Menu
          </button>
        </div>

        <div className="navbar__right-mobile">
          <button className="navbar__menu-btn" onClick={onMenuOpen} type="button" aria-label="Open menu">
            Menu
          </button>
          <div
            className={`navbar__hamburger ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
            role="button"
            tabIndex={0}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen nav overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="mobile-nav__content"
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  className="mobile-nav__link"
                  onClick={handleLinkClick}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.button
                className="mobile-nav__cta"
                onClick={() => { handleLinkClick(); onMenuOpen(); }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                View Menu
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
