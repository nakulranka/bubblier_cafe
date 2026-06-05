export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">bubblier<span className="footer__logo-dot"></span></div>
            <p className="footer__tagline">
              Handcrafted boba teas, artisan frappes, and fresh-baked
              delights in the heart of Jaipur.
            </p>
          </div>

          <div className="footer__links-group">
            <div>
              <div className="footer__links-title">Explore</div>
              <a href="#hero" className="footer__link">Home</a>
              <a href="#about" className="footer__link">Our Story</a>
              <a href="#gallery" className="footer__link">Gallery</a>
            </div>
            <div>
              <div className="footer__links-title">Info</div>
              <a href="#visit" className="footer__link">Location</a>
              <a href="#visit" className="footer__link">Hours</a>
              <a href="#visit" className="footer__link">Contact</a>
              <a
                href="https://www.zomato.com/jaipur/bubblier-vaishali-nagar"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
              >
                Zomato ↗
              </a>
            </div>
            <div>
              <div className="footer__links-title">We Serve</div>
              <span className="footer__link" style={{ cursor: 'default' }}>Bubble Tea</span>
              <span className="footer__link" style={{ cursor: 'default' }}>Frappes & Coffee</span>
              <span className="footer__link" style={{ cursor: 'default' }}>Croissants & Bagels</span>
              <span className="footer__link" style={{ cursor: 'default' }}>Pancakes</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__copy">
            © {new Date().getFullYear()} Bubblier, Vaishali Nagar, Jaipur. All rights reserved.
          </div>
          <div className="footer__socials">
            <a href="https://www.instagram.com/bubblier.in/" target="_blank" rel="noopener noreferrer" className="footer__social" aria-label="Instagram">📷</a>
            <a href="#" className="footer__social" aria-label="Facebook">📘</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
