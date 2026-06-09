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
              F-6A, Ground Floor,<br />
              Amir Manzil, Ramesh Marg,<br />
              C Scheme, Jaipur,<br />
              Rajasthan 302001
            </span>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Hours</span>
            <span className="visit__detail-value">
              Monday — Sunday<br />
              9:00 AM — 11:45 PM
            </span>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Contact</span>
            <span className="visit__detail-value">
              +91 73000 03836<br />
              +91 91404 82963
            </span>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Cost for Two</span>
            <span className="visit__detail-value">
              ₹1,500 approximately (without alcohol)
            </span>
          </div>

          <div className="visit__detail">
            <span className="visit__detail-label">Payment</span>
            <span className="visit__detail-value">
              Cash · Cards · UPI · Digital payments accepted
            </span>
          </div>

          <a
            href="https://www.zomato.com/jaipur/carbon-c-scheme"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--dark"
            style={{ width: 'fit-content', marginTop: '0.5rem' }}
          >
            View on Zomato →
          </a>
        </div>

        <div
          ref={mapRef}
          className={`visit__map reveal-right ${mapVis ? 'visible' : ''}`}
        >
          <iframe
            src="https://maps.google.com/maps?q=Carbon,+F-6A,+Amir+Manzil,+Ramesh+Marg,+C+Scheme,+Jaipur,+Rajasthan&t=&z=16&ie=UTF8&iwloc=&output=embed"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Carbon Location — C Scheme, Jaipur"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
