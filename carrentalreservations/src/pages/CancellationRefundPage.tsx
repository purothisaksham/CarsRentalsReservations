import Seo from '../components/seo/Seo';

export default function CancellationRefundPage() {
  return (
    <>
      <Seo title="Cancellation & Refund Policy | Car Rental Reservations" description="Cancellation and refund policy information for Car Rental Reservations and applicable third-party rental providers." canonicalPath="/cancellation-refund-policy" />
      <section className="page-hero small-hero">
        <div className="container">
          <span className="eyebrow">Cancellation & refund</span>
          <h1>Cancellation & Refund Policy</h1>
        </div>
      </section>

      <section className="container content-section legal-copy">
        <p>This policy is a placeholder template and should be reviewed by qualified legal counsel before being used as final legal policy.</p>
        <h2>1. Our Applicable Service Fees</h2>
        <p>Car Rental Reservations may charge applicable service fees for reservation assistance. These fees may be non-refundable depending on the nature of the service and the applicable policy.</p>
        <h2>2. Third-Party Rental Charges</h2>
        <p>Separate third-party rental charges, taxes, and optional add-ons are charged by the applicable rental provider and are subject to that provider’s payment and refund rules.</p>
        <h2>3. Provider Cancellation and Refund Policies</h2>
        <p>Refund eligibility for a reservation depends on the rental provider’s rules, the reservation terms, and the timing of any cancellation or modification request.</p>
        <h2>4. Service Fee Refunds</h2>
        <p>Refunds for any service fee charged by Car Rental Reservations are determined by the applicable policy and service conditions at the time of booking or assistance.</p>
        <h2>5. Contact</h2>
        <p>For questions about a reservation or applicable cancellation terms, contact the rental provider identified in the reservation or reach out to support@carsrentalsreservations.com for assistance with general service questions.</p>
      </section>
    </>
  );
}
