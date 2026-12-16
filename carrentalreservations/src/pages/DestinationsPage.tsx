import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';
import { destinations } from '../data/destinations';

export default function DestinationsPage() {
  return (
    <>
      <Seo title="Destinations | Car Rental Reservations" description="Explore destination pages for rental assistance across major U.S. cities and travel hubs." canonicalPath="/destinations" />
      <section className="page-hero small-hero">
        <div className="container">
          <span className="eyebrow">Destinations</span>
          <h1>Rental Assistance Across Popular U.S. Destinations</h1>
        </div>
      </section>

      <section className="container content-section">
        <div className="destination-grid">
          {destinations.map((destination) => (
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
    </>
  );
}
