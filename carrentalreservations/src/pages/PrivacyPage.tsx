import Seo from '../components/seo/Seo';

export default function PrivacyPage() {
  return (
    <>
      <Seo title="Privacy Policy | Car Rental Reservations" description="Privacy policy information for Car Rental Reservations." canonicalPath="/privacy-policy" />
      <section className="page-hero small-hero">
        <div className="container">
          <span className="eyebrow">Privacy policy</span>
          <h1>Privacy Policy</h1>
        </div>
      </section>

      <section className="container content-section legal-copy">
        <p>This Privacy Policy template should be reviewed by qualified legal counsel before use as final policy language.</p>
        <h2>1. Information We Collect</h2>
        <p>We may collect contact information, trip details, reservation-related information, and communication data when a customer submits a request or contacts us.</p>
        <h2>2. How We Use Information</h2>
        <p>Information is used to respond to inquiries, assist with reservation-related requests, communicate updates, and improve our service operations. We do not sell personal information.</p>
        <h2>3. Service Providers</h2>
        <p>We may use service providers to support email communications, analytics, website operations, and other business functions when appropriate.</p>
        <h2>4. Cookies and Analytics</h2>
        <p>We may use cookies or analytics tools to understand website activity and improve website performance. Any non-essential cookies should be used only in accordance with applicable consent requirements.</p>
        <h2>5. Data Security</h2>
        <p>We take reasonable steps to protect customer data; however, no system is completely secure.</p>
        <h2>6. Data Retention</h2>
        <p>We retain information only as long as needed for the purpose for which it was collected or as required by law.</p>
        <h2>7. Third-Party Websites</h2>
        <p>Our website may contain links to third-party websites. We are not responsible for their privacy practices or content.</p>
        <h2>8. Customer Rights</h2>
        <p>Customers may contact us to ask questions about their information or how it is used, subject to applicable legal requirements.</p>
        <h2>9. Contact</h2>
        <p>Please contact support@carsrentalsreservations.com with privacy-related questions.</p>
      </section>
    </>
  );
}
