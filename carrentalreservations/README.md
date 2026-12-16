# Car Rental Reservations

This project is a professional, transparent travel website for Car Rental Reservations, a US-focused travel intermediary and reservation assistance service. The website is designed for the domain carsrentalsreservations.com and uses the support email support@carsrentalsreservations.com.

## What this project does

- Promotes the Car Rental Reservations brand and positioning
- Explains the intermediary business model clearly
- Discloses that the company does not own or operate rental vehicles
- Provides reservation assistance forms and helpful travel content
- Includes destination pages and FAQ content
- Is built for GitHub Pages hosting with a custom domain

## Technologies used

- React
- TypeScript
- Vite
- React Router
- GitHub Pages deployment workflow

## Local setup

1. Install Node.js LTS.
2. In the project folder, run:

```bash
npm install
```

3. Start the local site:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
```

## Build and type-check scripts

```bash
npm run build
npm run typecheck
```

## GitHub Pages deployment

1. Push the project to GitHub.
2. Open the repository on GitHub.
3. Go to Settings → Pages.
4. Choose the deployment source.
5. Add the custom domain: carsrentalsreservations.com
6. Save and enable HTTPS.

## Custom domain setup

The `CNAME` file contains:

```text
carsrentalsreservations.com
```

See [CUSTOM-DOMAIN.md](CUSTOM-DOMAIN.md) for the DNS guide.

## Business information

The live business configuration is located here:

- [src/config/site.ts](src/config/site.ts)

Current final business details:

- Brand: Car Rental Reservations
- Domain: carsrentalsreservations.com
- Support email: support@carsrentalsreservations.com
- Phone: Email only
- Business hours: Mon–Sun: 10:00 AM–7:00 PM Central Time
- Address: Little Rock, AR
- Legal company name: CarsRentalsReservations

## Where to update images and content

- Destination content: [src/data/destinations.ts](src/data/destinations.ts)
- Main page copy: [src/pages/HomePage.tsx](src/pages/HomePage.tsx)
- Legal and FAQ pages: [src/pages](src/pages)
- Global styling: [src/styles/global.css](src/styles/global.css)

## Form submission

The reservation request and contact forms prepare a complete email inquiry and open the visitor's email application addressed to `support@carsrentalsreservations.com`. This provides launch-ready static-site submissions without storing customer data in the browser or exposing sensitive information to third-party scripts.

For automated CRM or database intake, connect:

- [src/components/forms/ReservationRequestForm.tsx](src/components/forms/ReservationRequestForm.tsx)
- [src/pages/ContactPage.tsx](src/pages/ContactPage.tsx)

## Final live details

- Phone: Email only
- Business hours: Mon–Sun: 10:00 AM–7:00 PM Central Time
- Business address: Little Rock, AR
- Legal company name: CarsRentalsReservations
- Support email: support@carsrentalsreservations.com

## Repository notes

- `CNAME` is set for the live domain: carsrentalsreservations.com
- `robots.txt` and `sitemap.xml` are configured for the live domain
- The project is structured for a transparent intermediary business model, not a rental operator

## Contact

For support or follow-up, email:

support@carsrentalsreservations.com