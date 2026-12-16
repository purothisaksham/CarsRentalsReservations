import { Link } from 'react-router-dom';
import Seo from '../components/seo/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo title="Page Not Found | Car Rental Reservations" description="The page you requested could not be found." canonicalPath="/404" />
      <section className="container content-section not-found">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you requested could not be found.</p>
        <Link to="/" className="primary-button">Return Home</Link>
      </section>
    </>
  );
}
