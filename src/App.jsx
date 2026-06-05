import { useState, useCallback } from 'react';
import './index.css';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ParallaxBanner from './components/ParallaxBanner';
import Marquee from './components/Marquee';
import MenuOverlay from './components/Menu';
import MenuButton from './components/MenuButton';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Visit from './components/Visit';
import Footer from './components/Footer';
import CursorFollower from './components/CursorFollower';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const handleMenuOpen = useCallback(() => setMenuOpen(true), []);
  const handleMenuClose = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <Preloader />
      <CursorFollower />
      <Navbar onMenuOpen={handleMenuOpen} />
      <Hero />
      <Marquee />
      <About />
      <ParallaxBanner
        image="/images/zomato_img_2.webp"
        quote="Life is too short for bad tea."
        author="bubblier"
      />
      <Gallery />
      <ParallaxBanner
        image="/images/zomato_img_8.webp"
        quote="Every sip tells a story."
        author="bubblier"
      />
      <Testimonials />
      <Visit />
      <Footer />

      {/* Floating menu button + overlay */}
      <MenuButton onClick={handleMenuOpen} />
      <MenuOverlay
        isOpen={menuOpen}
        onClose={handleMenuClose}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </>
  );
}

export default App;
