import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { siteConfig } from '../../config/site';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-topbar">
        <div className="container topbar-inner">
          <span>Independent travel reservation assistance</span>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </div>
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={closeMenu} aria-label="Car Rental Reservations home">
          <span className="brand-mark">CR</span>
          <span className="brand-copy">
            <strong>Car Rental</strong>
            <small>Reservations</small>
          </span>
        </Link>

        <nav id="main-navigation" className={`main-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Main navigation">
          {siteConfig.nav.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={closeMenu}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/reservation-assistance" className="primary-button header-cta" onClick={closeMenu}>
            Request Assistance
          </Link>
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((current) => !current)}
            aria-expanded={mobileMenuOpen}
            aria-controls="main-navigation"
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
