import { Link } from 'react-router-dom';
import ReservationRequestForm from '../components/forms/ReservationRequestForm';
import Seo from '../components/seo/Seo';
import { destinations } from '../data/destinations';

const homeDestinations = destinations.slice(0, 6);

export default function HomePage() {
  return (
    <>
      <Seo
        title="Car Rental Reservations | Travel Reservation Assistance"
        description="CarRentalReservations.com helps travelers arrange car-rental reservations across the United States through applicable rental providers and booking partners."
        canonicalPath="/"
      />

      <section className="hero-section home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Independent car rental assistance</span>
            <h1>Your Global Car Rental Experts</h1>
            <p className="lead">
              Seamless reservation support, guided by a dedicated travel team. Compare available rental options and plan your next journey with confidence.
            </p>
            <div className="hero-actions">
              <Link to="/reservation-assistance" className="primary-button">
                Request Assistance
              </Link>
              <a href="mailto:support@carsrentalsreservations.com" className="secondary-button">
                Talk to a Specialist
              </a>
            </div>
            <div className="hero-proof">
              <div><strong>50+</strong><span>destinations</span></div>
              <div><strong>7 days</strong><span>support available</span></div>
              <div><strong>1:1</strong><span>reservation help</span></div>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85"
              alt="Luxury car on an open scenic road"
            />
            <div className="hero-visual-card">
              <span className="visual-icon">✓</span>
              <div>
                <strong>Personalized assistance</strong>
                <small>From request to pickup</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="assistance-strip">
        <div className="container assistance-grid">
          <article>
            <span>01</span>
            <div><h3>Third-party options</h3><p>Compare published options across independent rental providers.</p></div>
          </article>
          <article>
            <span>02</span>
            <div><h3>Reservation guidance</h3><p>Get help selecting a vehicle and understanding booking terms.</p></div>
          </article>
          <article>
            <span>03</span>
            <div><h3>Clear transparency</h3><p>We explain fees, requirements, and our role before you proceed.</p></div>
          </article>
        </div>
      </section>

      <section className="gray-section">
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">Reservation assistance form</span>
            <h2>Tell us about your trip</h2>
          </div>
          <ReservationRequestForm />
        </div>
      </section>

      <section className="container content-section">
        <div className="section-heading">
          <span className="eyebrow">What we do</span>
          <h2>Travel Reservation Assistance Without the Hassle</h2>
        </div>
        <div className="two-column">
          <div>
            <p>
              Travelers often need to search multiple rental providers, compare vehicle categories, and review varying rental terms before making a decision.
            </p>
            <p>
              Car Rental Reservations helps travelers navigate that process by reviewing available rental options and assisting with the reservation request process through applicable third-party rental providers and booking partners.
            </p>
          </div>
          <div className="info-panel">
            <h3>Our role</h3>
            <ul>
              <li>Help identify applicable rental options.</li>
              <li>Assist with reservation requests and comparison of available terms.</li>
              <li>Help travelers understand provider requirements and next steps.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container content-section">
        <div className="section-heading center">
          <span className="eyebrow">How it works</span>
          <h2>Simple steps to help you get started</h2>
        </div>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <h3>Tell Us What You Need</h3>
            <p>Share your travel dates, locations, driver information, and vehicle preferences.</p>
          </div>
          <div className="step-card">
            <div className="step-number">02</div>
            <h3>Review Available Options</h3>
            <p>Our reservation assistance process helps identify applicable rental options through third-party providers and booking partners.</p>
          </div>
          <div className="step-card">
            <div className="step-number">03</div>
            <h3>Arrange Your Reservation</h3>
            <p>Once you select an applicable option, the reservation can be arranged according to the applicable provider's requirements.</p>
          </div>
          <div className="step-card">
            <div className="step-number">04</div>
            <h3>Pick Up From the Rental Provider</h3>
            <p>The vehicle is collected directly from the applicable third-party rental provider.</p>
          </div>
        </div>
      </section>

      <section className="container content-section">
        <div className="section-heading center">
          <span className="eyebrow">Why use our service</span>
          <h2>Helpful support, clear information, and a smoother process</h2>
        </div>
        <div className="benefits-grid">
          <div className="benefit-card">
            <h3>Save Time</h3>
            <p>Get assistance instead of navigating multiple rental options on your own.</p>
          </div>
          <div className="benefit-card">
            <h3>Reservation Support</h3>
            <p>Receive assistance throughout the reservation process.</p>
          </div>
          <div className="benefit-card">
            <h3>Clear Information</h3>
            <p>Understand applicable rental terms and service fees before completing your reservation.</p>
          </div>
          <div className="benefit-card">
            <h3>Human Assistance</h3>
            <p>Get help from a reservation representative when you need it.</p>
          </div>
        </div>
      </section>

      <section className="container content-section">
        <div className="transparency-panel">
          <div className="section-heading">
            <span className="eyebrow">Transparency</span>
            <h2>Who Provides the Vehicle?</h2>
          </div>
          <p>
            Car Rental Reservations does not own, operate, or maintain rental vehicles. We provide travel and reservation assistance and help customers arrange reservations through applicable third-party rental providers. The vehicle, rental agreement, pickup process, and applicable rental requirements are handled by the rental provider identified in the reservation.
          </p>
        </div>
      </section>

      <section className="gray-section">
        <div className="container content-section">
          <div className="section-heading center">
            <span className="eyebrow">Transparent service fees</span>
            <h2>Transparent Service Fees</h2>
          </div>
          <p className="fees-copy">
            Any applicable service fees are clearly disclosed before you complete your reservation — no surprises, no hidden charges added after the fact.
          </p>
          <div className="fee-boxes">
            <div className="fee-box">
              <h3>Our service fees</h3>
              <p>Any applicable service fee for our reservation assistance is disclosed clearly before you complete the reservation process.</p>
            </div>
            <div className="fee-box">
              <h3>Third-party rental charges</h3>
              <p>Base rental charges, taxes, optional add-ons, insurance, and provider-specific fees are separate and governed by the applicable rental provider.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container content-section">
        <div className="section-heading center">
          <span className="eyebrow">Popular destinations</span>
          <h2>Travel assistance across the United States</h2>
        </div>
        <div className="destination-grid">
          {homeDestinations.map((destination) => (
            <article className="destination-card" key={destination.slug}>
              <img src={destination.image} alt={destination.name} />
              <div className="destination-body">
                <h3>{destination.name}</h3>
                <p>{destination.description}</p>
                <Link to={`/destinations/${destination.slug}`} className="text-link">
                  Rental Assistance
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container content-section">
        <div className="trust-strip">
          <h2>Travel Intermediary, Not a Rental Operator</h2>
          <p>
            We are a travel intermediary. We do not own rental vehicles. Rental vehicles are supplied by applicable third-party providers. Rental terms can vary. Availability is subject to the provider. Applicable service fees are disclosed before completion. The rental agreement is governed by the applicable rental provider's terms.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow light">Ready to get started?</span>
            <h2>Ready to Arrange Your Rental?</h2>
            <p>Tell us what you need and our reservation assistance team can help you review the next steps.</p>
          </div>
          <div className="cta-actions">
            <Link to="/reservation-assistance" className="primary-button light-button">
              Request Assistance
            </Link>
            <Link to="/contact" className="secondary-button light-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
