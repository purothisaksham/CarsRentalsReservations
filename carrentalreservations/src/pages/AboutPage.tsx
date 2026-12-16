import Seo from '../components/seo/Seo';

export default function AboutPage() {
  return (
    <>
      <Seo title="About Us | Car Rental Reservations" description="Learn how Car Rental Reservations helps travelers arrange car-rental reservations through applicable third-party rental providers." canonicalPath="/about" />
      <section className="page-hero small-hero">
        <div className="container">
          <span className="eyebrow">About us</span>
          <h1>About Car Rental Reservations</h1>
        </div>
      </section>

      <section className="container content-section">
        <div className="two-column">
          <div>
            <h2>Who We Are</h2>
            <p>
              Car Rental Reservations is an independent travel intermediary focused on helping travelers arrange car-rental reservations.
            </p>
          </div>
          <div>
            <h2>What We Do</h2>
            <p>
              Car Rental Reservations helps travelers arrange car-rental reservations through applicable third-party rental providers and booking partners. We do not own, operate, or rent vehicles. Our role is to provide reservation assistance and help travelers navigate available rental options.
            </p>
          </div>
        </div>

        <div className="content-card">
          <h2>How Our Service Works</h2>
          <p>
            Travelers submit their trip details, preferences, and requirements. We help review available options and provide information about the reservation process so the traveler can make an informed decision.
          </p>
        </div>

        <div className="content-card">
          <h2>Our Commitment to Transparency</h2>
          <p>
            We are committed to explaining our role clearly. We are not the vehicle owner or rental operator. We help facilitate the reservation process through applicable third-party rental providers, and the final rental agreement is governed by the applicable provider's terms.
          </p>
        </div>

        <div className="content-card warning-card">
          <h2>What We Don't Do</h2>
          <ul>
            <li>We don't own rental vehicles.</li>
            <li>We don't operate rental fleets.</li>
            <li>We don't operate rental locations.</li>
            <li>We don't directly provide rental vehicles.</li>
          </ul>
        </div>
      </section>
    </>
  );
}
