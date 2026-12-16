import { Link, useParams } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { destinationsBySlug } from '../data/destinations';

export default function DestinationPage() {
  const { slug } = useParams();
  const destination = slug ? destinationsBySlug[slug] : undefined;

  if (!destination) {
    return (
      <section className="container content-section not-found">
        <h1>Destination Not Found</h1>
        <Link to="/destinations" className="primary-button">Back to Destinations</Link>
      </section>
    );
  }

  return (
    <>
      <Seo
        title={`${destination.name} | Car Rental Reservations`}
        description={`Learn more about rental assistance for ${destination.name} and how to arrange travel planning with a car-rental reservation request.`}
        canonicalPath={`/destinations/${destination.slug}`}
        image={destination.image}
      />

      <section className="page-hero small-hero destination-hero">
        <div className="container">
          <span className="eyebrow">Destination guide</span>
          <h1>{destination.name}</h1>
        </div>
      </section>

      <section className="container content-section">
        <div className="destination-intro">
          <img src={destination.image} alt={destination.name} />
          <div>
            <p>{destination.intro}</p>
            <p>
              Many travelers choose rental transportation in this destination for airport access, family travel, work trips, or multi-stop itineraries. Reservation assistance can help review relevant options before arranging a trip.
            </p>
          </div>
        </div>

        <div className="content-card">
          <h2>General Travel Considerations</h2>
          <ul>
            {destination.considerations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="content-card">
          <h2>Why Travelers May Consider Rental Transportation</h2>
          <p>
            Rental transportation can be useful when travelers need flexibility between multiple stops, airport pickups, or a trip that requires more room or convenience than other transportation options. The best choice depends on the trip, provider availability, driver requirements, and applicable travel plans.
          </p>
        </div>

        <div className="inline-cta">
          <p>Need help arranging a reservation for {destination.name}?</p>
          <Link to="/reservation-assistance" className="primary-button">Request Assistance</Link>
        </div>

        <div className="notice-box">
          Car Rental Reservations helps travelers arrange car-rental reservations through applicable third-party rental providers and booking partners. The vehicle, rental agreement, and pickup process are handled by the applicable rental provider.
        </div>
      </section>
    </>
  );
}
