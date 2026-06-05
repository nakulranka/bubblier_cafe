import { useScrollReveal } from '../hooks/useParallax';

export default function Visit() {
  const { ref: infoRef, isVisible: infoVis } = useScrollReveal(0.1);
  const { ref: mapRef, isVisible: mapVis } = useScrollReveal(0.1);

  return (
    <section className="visit" id="visit">
      <div className="visit__container">
        <div
          ref={infoRef}
          className={`visit__info reveal-left ${infoVis ? 'visible' : ''}`}
        >
          <div>
            <span className="section-label">Visit Us</span>
            <h2 className="section-title">
              Come Say <em>Hello</em>
            </h2>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Address</span>
            <span className="visit__detail-value">
              Corner Plot, Terrace Floor,<br />
              C Block, Navajyoti Building,<br />
              Amrapali Circle, Vaishali Nagar,<br />
              Jaipur, Rajasthan 302021
            </span>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Hours</span>
            <span className="visit__detail-value">
              Monday — Sunday<br />
              11:00 AM — 10:45 PM
            </span>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Contact</span>
            <span className="visit__detail-value">
              +91 96100 35544
            </span>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Cost for Two</span>
            <span className="visit__detail-value">
              ₹800 approximately
            </span>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Payment</span>
            <span className="visit__detail-value">
              Cash · Cards · UPI · Digital payments accepted
            </span>
          </div>

          <a
            href="https://www.zomato.com/jaipur/bubblier-vaishali-nagar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--dark"
            style={{ width: 'fit-content', marginTop: '0.5rem' }}
          >
            Order on Zomato →
          </a>
        </div>

        <div
          ref={mapRef}
          className={`visit__map reveal-right ${mapVis ? 'visible' : ''}`}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.5!2d75.7432158!3d26.9119467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db3f8a0a01a9b%3A0x5f47f33e4f04b6e5!2sBubblier!5e0!3m2!1sen!2sin!4v1"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Bubblier Location — Vaishali Nagar, Jaipur"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
