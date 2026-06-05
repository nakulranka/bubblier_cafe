import { motion, AnimatePresence } from 'framer-motion';
import { useNavbarScroll } from '../hooks/useParallax';

export default function MenuButton({ onClick }) {
  const scrolled = useNavbarScroll();

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.button
          className="menu-fab"
          onClick={onClick}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Open menu"
          type="button"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
          <span>Menu</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
