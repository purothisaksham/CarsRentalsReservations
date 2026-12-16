import { Link } from 'react-router-dom';
import ReservationRequestForm from '../components/forms/ReservationRequestForm';
import Seo from '../components/seo/Seo';

export default function ReservationAssistancePage() {
  return (
    <>
      <Seo
        title="Reservation Assistance | Car Rental Reservations"
        description="Request car-rental reservation assistance. Availability, pricing, vehicle category, and rental terms are subject to the applicable rental provider."
        canonicalPath="/reservation-assistance"
      />

      <section className="page-hero small-hero">
        <div className="container">
          <span className="eyebrow">Reservation assistance</span>
          <h1>Request Reservation Assistance</h1>
        </div>
      </section>

      <section className="container content-section">
        <ReservationRequestForm />
        <p className="notice-box">
          Submitting this request does not by itself guarantee a rental reservation. Availability, pricing, vehicle category, and rental terms are subject to the applicable rental provider.
        </p>
      </section>

      <section className="container content-section">
        <div className="section-heading">
          <span className="eyebrow">What happens next</span>
          <h2>How the process works</h2>
        </div>
        <ol className="numbered-list">
          <li>We review your request.</li>
          <li>Applicable options can be identified.</li>
          <li>You can review relevant reservation information.</li>
          <li>The reservation may be arranged according to applicable provider requirements.</li>
          <li>You receive the applicable reservation information.</li>
        </ol>
      </section>

      <section className="container content-section">
        <div className="inline-cta">
          <p>Need help before submitting your request?</p>
          <Link to="/contact" className="primary-button">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
