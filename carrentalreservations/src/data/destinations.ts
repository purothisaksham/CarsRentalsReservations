export type Destination = {
  slug: string;
  name: string;
  image: string;
  description: string;
  intro: string;
  considerations: string[];
};

export const destinations: Destination[] = [
  {
    slug: 'new-york-city',
    name: 'New York City',
    image:
      'https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=1200&q=80',
    description: 'Major airport hubs and busy itineraries often make flexible rental assistance valuable for travelers visiting New York City.',
    intro:
      'When planning a trip to New York City, many travelers look for transportation that fits airport arrivals, family travel, or a few days of exploring beyond the city core.',
    considerations: [
      'Airport arrivals and downtown pickup timing can vary depending on the flight and rental provider schedule.',
      'Travelers often compare rental terms, trip length, and vehicle preferences before finalizing a reservation.',
      'Reservation assistance can help review available rental options and provider requirements.',
    ],
  },
  {
    slug: 'los-angeles',
    name: 'Los Angeles',
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    description: 'Los Angeles trips often involve airport pickups, long-distance driving, and flexible travel planning for vacations or business visits.',
    intro:
      'Los Angeles is a common destination for business travel, family vacations, and extended stays, where travelers may need assistance comparing rental options and pickup logistics.',
    considerations: [
      'Airport pickup timing and vehicle availability can vary by provider and date.',
      'Travelers may want assistance evaluating one-way or round-trip rental needs.',
      'Reservation assistance can help clarify applicable vehicle categories and provider terms.',
    ],
  },
  {
    slug: 'las-vegas',
    name: 'Las Vegas',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    description: 'Las Vegas visitors often need reliable transportation for airport pickups, casino trips, and multi-stop itineraries.',
    intro:
      'Las Vegas is a popular travel destination where families, couples, and convention travelers may need help arranging rental transportation while comparing provider options.',
    considerations: [
      'Airport pickup and return timing often require careful planning, especially during peak travel periods.',
      'Reservation terms can vary across providers, including vehicle type and age requirements.',
      'A reservation assistant can help review next steps and relevant provider requirements.',
    ],
  },
  {
    slug: 'chicago',
    name: 'Chicago',
    image:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
    description: 'Chicago travelers may need a rental vehicle for business travel, family trips, or navigating multiple destinations within the region.',
    intro:
      'Travelers heading to Chicago may need assistance arranging a rental reservation that fits their dates, trip length, and pickup location.',
    considerations: [
      'Airport and downtown pickup locations may influence travel plans and reservation timing.',
      'Vehicle preference and driver requirements are often reviewed before finalizing details.',
      'Applicable fees and terms may be disclosed by the selected rental provider.',
    ],
  },
  {
    slug: 'miami',
    name: 'Miami',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    description: 'Miami travelers often compare rental options for beach vacations, family travel, and business trips throughout the region.',
    intro:
      'Miami is a popular destination for road trips, airport transfers, and leisure travel. Travelers may wish to compare rental options and review provider-specific requirements.',
    considerations: [
      'Airport and coastal trip planning may affect the type of vehicle needed.',
      'Reservation assistance can help identify available options and next steps.',
      'Terms, availability, and fees are determined by the applicable provider.',
    ],
  },
  {
    slug: 'orlando',
    name: 'Orlando',
    image:
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
    description: 'Orlando visitors often plan rentals for family vacations, park travel, and multi-stop itineraries across central Florida.',
    intro:
      'Orlando trips frequently include family travel and flexible transportation planning. Travelers may want help identifying options that fit their schedule and preferences.',
    considerations: [
      'Family travel often requires more planning around luggage, seating, and trip length.',
      'Reservation terms vary by provider and vehicle category.',
      'A rental provider is responsible for the final rental agreement and pickup details.',
    ],
  },
  {
    slug: 'san-francisco',
    name: 'San Francisco',
    image:
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80',
    description: 'Travelers to San Francisco may need a rental vehicle for airport access, scenic drives, or wider regional travel.',
    intro:
      'Many travelers visiting San Francisco are balancing city access with intercity travel needs and may want a clearer view of available rental options.',
    considerations: [
      'Airport availability and pickup logistics can influence the reservation and travel plan.',
      'Vehicle category and terms can vary depending on the provider and rental dates.',
      'Reservation assistance helps travelers understand the process before completion.',
    ],
  },
  {
    slug: 'boston',
    name: 'Boston',
    image:
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80',
    description: 'Boston trips may involve airport pickups, university visits, and broader New England travel planning.',
    intro:
      'Travelers visiting Boston often need flexible transportation for airport arrivals, regional travel, or a longer trip plan across several destinations.',
    considerations: [
      'Trip dates and airport pickup location may influence the rental option selected.',
      'Applicable provider terms and requirements can vary.',
      'Reservation assistance can support next steps and clarify available options.',
    ],
  },
  {
    slug: 'atlanta',
    name: 'Atlanta',
    image:
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80',
    description: 'Atlanta travelers may seek help arranging rental transportation for meetings, family travel, and regional itineraries.',
    intro:
      'For Atlanta trips, travelers often compare rental options for airport access and business or family travel needs.',
    considerations: [
      'Vehicle availability is subject to the selected provider and travel dates.',
      'Driver age and vehicle preference details are reviewed with the rental provider.',
      'Applicable terms, pricing, and fees are disclosed by the provider at the time of booking.',
    ],
  },
  {
    slug: 'dallas',
    name: 'Dallas',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    description: 'Dallas travelers often need road-trip flexibility for meetings, relocations, or family travel across the region.',
    intro:
      'Dallas is a common travel destination for business and leisure travelers seeking rental transportation for convenience and flexibility.',
    considerations: [
      'Airport pickup and return plans can affect vehicle selection and timing.',
      'Reservation assistance helps travelers understand provider requirements and applicable terms.',
      'The selected provider ultimately handles the rental agreement and vehicle pickup.',
    ],
  },
  {
    slug: 'houston',
    name: 'Houston',
    image:
      'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1200&q=80',
    description: 'Houston visitors may need rental assistance for family travel, airport arrivals, and longer regional drives.',
    intro:
      'Houston travel plans often include airport timing, group travel, and daily movement between multiple areas of the city or surrounding region.',
    considerations: [
      'Reservation assistance can help identify relevant provider options and compare terms.',
      'Vehicle category and pickup timing vary depending on the selected provider.',
      'The rental agreement remains governed by the applicable provider.',
    ],
  },
  {
    slug: 'seattle',
    name: 'Seattle',
    image:
      'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80',
    description: 'Seattle travelers may seek rental transportation for airport pickups, scenic drives, and cross-state travels.',
    intro:
      'Travelers planning a Seattle trip may need flexible transportation, especially when balancing airport access with broader regional exploration.',
    considerations: [
      'Vehicle availability and pickup timing can change based on dates and provider schedules.',
      'Travelers may compare vehicle categories and trip types before completing a reservation.',
      'Applicable rental terms are subject to the provider chosen for the reservation.',
    ],
  },
  {
    slug: 'denver',
    name: 'Denver',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    description: 'Denver visitors may need a rental vehicle for road trips, airport arrangements, or travel across the Rocky Mountain region.',
    intro:
      'Travelers to Denver may compare rental options for airport pickups, family travel, or scenic destination travel throughout the region.',
    considerations: [
      'Trip type and pickup location can affect overall travel planning.',
      'Rental provider requirements and pricing can vary by time and vehicle category.',
      'Reservation assistance helps identify relevant booking options before you proceed.',
    ],
  },
  {
    slug: 'phoenix',
    name: 'Phoenix',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    description: 'Phoenix travelers often seek flexible transportation for family vacations, airport arrivals, and warmer-weather road trips.',
    intro:
      'Whether traveling for business or leisure, many Phoenix visitors want support arranging a vehicle that matches their trip and schedule.',
    considerations: [
      'Availability can vary by season, provider, and pickup location.',
      'Traveler preferences may include vehicle category, trip type, and driver requirements.',
      'The applicable rental provider determines the final reservation terms.',
    ],
  },
  {
    slug: 'washington-dc',
    name: 'Washington, DC',
    image:
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=80',
    description: 'Washington, DC travelers may need rental transportation for government, family, or weekend travel plans.',
    intro:
      'Trips to Washington, DC often include airport access, business schedules, and flexible transportation planning across the metro area and nearby destinations.',
    considerations: [
      'Airport and downtown pickup timing may affect the reservation plan.',
      'Comparing available provider options can help travelers choose a suitable reservation path.',
      'The applicable rental provider remains responsible for vehicle terms and pickup logistics.',
    ],
  },
];

export const destinationsBySlug = Object.fromEntries(
  destinations.map((destination) => [destination.slug, destination]),
) as Record<string, Destination>;
