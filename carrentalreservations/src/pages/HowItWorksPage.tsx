import Seo from '../components/seo/Seo';

export default function HowItWorksPage() {
  return (
    <>
      <Seo title="How It Works | Car Rental Reservations" description="Learn how reservation assistance works, from submitting a request to picking up your vehicle from the applicable rental provider." canonicalPath="/how-it-works" />
      <section className="page-hero small-hero">
        <div className="container">
          <span className="eyebrow">How it works</span>
          <h1>How Reservation Assistance Works</h1>
        </div>
      </section>

      <section className="container content-section">
        <div className="journey-list">
          <div className="journey-item">
            <span className="journey-step">Step 1</span>
            <h2>Submit Your Request</h2>
            <p>Share your trip dates, locations, driver information, and preferred vehicle type.</p>
          </div>
          <div className="journey-item">
            <span className="journey-step">Step 2</span>
            <h2>Review Your Requirements</h2>
            <p>We review your preferences and key trip details to help prepare an accurate request.</p>
          </div>
          <div className="journey-item">
            <span className="journey-step">Step 3</span>
            <h2>Identify Applicable Options</h2>
            <p>Our process focuses on identifying rental options that may be relevant to your requested itinerary.</p>
          </div>
          <div className="journey-item">
            <span className="journey-step">Step 4</span>
            <h2>Review Rental Terms</h2>
            <p>We help you review key terms such as pricing, fees, age requirements, and provider conditions before proceeding.</p>
          </div>
          <div className="journey-item">
            <span className="journey-step">Step 5</span>
            <h2>Arrange the Reservation</h2>
            <p>Once a suitable option is identified, the reservation can be arranged according to the applicable provider's requirements.</p>
          </div>
          <div className="journey-item">
            <span className="journey-step">Step 6</span>
            <h2>Receive Reservation Information</h2>
            <p>The customer receives the applicable reservation information and next-step details from the provider or the booking process.</p>
          </div>
          <div className="journey-item">
            <span className="journey-step">Step 7</span>
            <h2>Pick Up the Vehicle From the Applicable Provider</h2>
            <p>The vehicle is collected directly from the applicable third-party rental provider that provides the rental agreement.</p>
          </div>
        </div>

        <div className="content-card">
          <h2>Important provider factors</h2>
          <p>The applicable rental provider may determine:</p>
          <ul>
            <li>Vehicle availability</li>
            <li>Vehicle category</li>
            <li>Driver requirements</li>
            <li>Age requirements</li>
            <li>Identification requirements</li>
            <li>Deposit requirements</li>
            <li>Payment requirements</li>
            <li>Insurance options</li>
            <li>Fuel policy</li>
            <li>Mileage policy</li>
            <li>Cancellation policy</li>
            <li>Pickup requirements</li>
            <li>Additional-driver requirements</li>
          </ul>
          <p>Car Rental Reservations does not control these policies, and they are governed by the applicable rental provider.</p>
        </div>
      </section>
    </>
  );
}
