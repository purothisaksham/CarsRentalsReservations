import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark">CR</span>
            <span>{siteConfig.brand}</span>
          </div>
          <p>{siteConfig.footerDescription}</p>
          <p className="intermediary-note">
            Car Rental Reservations is an independent travel intermediary and reservation assistance service. We do not own, operate, or rent vehicles.
          </p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/destinations">Destinations</Link></li>
            <li><Link to="/reservation-assistance">Reservation Assistance</Link></li>
          </ul>
        </div>

        <div>
          <h3>Support</h3>
          <ul className="footer-links">
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/terms-and-conditions">Terms & Conditions</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/cancellation-refund-policy">Cancellation & Refund Policy</Link></li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer-links compact">
            <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            {siteConfig.phone ? <li><a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a></li> : <li>{siteConfig.phoneLabel}</li>}
            <li>{siteConfig.businessHours}</li>
            <li>{siteConfig.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 Car Rental Reservations. All rights reserved.</p>
          <p>{siteConfig.domain}</p>
        </div>
      </div>
    </footer>
  );
}
