import Seo from '../components/seo/Seo';

const faqs = [
	{
		question: 'What is Car Rental Reservations?',
		answer: 'Car Rental Reservations is an independent travel intermediary and reservation assistance service helping travelers arrange car-rental reservations through applicable third-party rental providers and booking partners.',
	},
	{
		question: 'Are you a car rental company?',
		answer: 'No. We do not own, operate, or rent vehicles. We provide travel and reservation assistance to help travelers review available options and arrange reservations with applicable third-party providers.',
	},
	{
		question: 'Do you own rental cars?',
		answer: 'No. We do not own, operate, or maintain rental vehicles.',
	},
	{
		question: 'Who provides the vehicle?',
		answer: 'The applicable third-party rental provider provides the vehicle, rental agreement, and pickup details for the selected reservation.',
	},
	{
		question: 'Who is responsible for the rental agreement?',
		answer: 'The applicable rental provider is responsible for the final rental agreement and the terms associated with that rental.',
	},
	{
		question: 'How does reservation assistance work?',
		answer:
			'Travelers submit their trip details and requirements. We help identify applicable options and provide information about the reservation process, while the final provider handles the booking and vehicle pickup.',
	},
	{
		question: 'Do you compare rental options?',
		answer:
			'Our process can help travelers review available options and relevant terms, but any final comparison and utilization of provider options depend on the information available at the time of the request and the applicable provider.',
	},
	{
		question: 'Are service fees charged?',
		answer:
			'Potential service fees may apply for our reservation assistance services. Any applicable fees are disclosed before completion of the reservation process.',
	},
	{
		question: 'When are service fees disclosed?',
		answer:
			'Applicable service fees are disclosed before a reservation is completed, so travelers understand any relevant charges before proceeding.',
	},
	{
		question: 'Are rental prices guaranteed?',
		answer:
			'No. Availability, pricing, and vehicle category are subject to the applicable rental provider and may change depending on the reservation details and provider terms.',
	},
	{
		question: 'Does submitting a request automatically confirm a reservation?',
		answer: 'No. Submitting a request does not by itself guarantee a rental reservation.',
	},
	{
		question: 'Who determines rental requirements?',
		answer:
			'The applicable rental provider determines vehicle availability, age requirements, identification requirements, deposit requirements, insurance options, fuel policy, and other rental-related terms.',
	},
	{
		question: 'What documents may I need?',
		answer:
			'Documents can vary by provider and location. Common requirements may include a valid driver’s license, payment method, and any additional items required by the applicable provider.',
	},
	{
		question: 'What happens if the rental provider changes availability?',
		answer:
			'Availability can change based on the provider, trip timing, and current inventory. If availability changes, the selected provider’s terms and current status apply.',
	},
	{
		question: 'Who handles vehicle pickup?',
		answer: 'Vehicle pickup is handled by the applicable third-party rental provider identified in the reservation.',
	},
	{
		question: 'Who handles cancellation or modification requests?',
		answer:
			' Cancellation or modification requests are governed by the applicable provider’s policy and the terms associated with that reservation.',
	},
	{
		question: 'Who should I contact about my rental?',
		answer:
			'Customers should contact the applicable rental provider for details about the vehicle agreement and pickup process. For general questions about our assistance process, contact Car Rental Reservations using the support channels provided on the contact page.',
	},
];

export default function FaqPage() {
	return (
		<>
			<Seo
				title="FAQ | Car Rental Reservations"
				description="Frequently asked questions about the role of Car Rental Reservations, service fees, rental providers, and the reservation process."
				canonicalPath="/faq"
			/>
			<section className="page-hero small-hero">
				<div className="container">
					<span className="eyebrow">FAQ</span>
					<h1>Frequently Asked Questions</h1>
				</div>
			</section>

			<section className="container content-section">
				<div className="faq-list">
					{faqs.map((faq) => (
						<details className="faq-item" key={faq.question}>
							<summary>{faq.question}</summary>
							<p>{faq.answer}</p>
						</details>
					))}
				</div>
			</section>
		</>
	);
}
