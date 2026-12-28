export type PackageCategory = "Domestic" | "International";

export interface TourPackage {
  slug: string;
  destination: string;
  title: string;
  category: PackageCategory;
  image: string;
  /** Placeholder only — actual package duration to be confirmed on enquiry */
  duration: string;
  /** Starting price intentionally omitted until actual pricing is provided */
  startingPrice?: string;
  shortDescription: string;
  itineraryPlaceholder: string[];
  hotelInfo: string;
  transportInfo: string;
  inclusions: string[];
  exclusions: string[];
  terms: string[];
}

const DEFAULT_ITINERARY_PLACEHOLDERS = [
  "Day 1: Arrival & transfer details — placeholder (to be finalized based on your travel dates).",
  "Day 2: Local sightseeing & stay plan — placeholder (customizable per group preference).",
  "Day 3: Additional excursion / leisure day — placeholder (actual schedule shared on enquiry).",
  "Final Day: Check-out & departure transfer — placeholder (subject to flight/train timings).",
];

const DEFAULT_INCLUSIONS_PLACEHOLDER = [
  "Final list of inclusions will be confirmed in your official quotation.",
  "Hotel stay, meals, sightseeing, and transfers are configured per your chosen package tier.",
];

const DEFAULT_EXCLUSIONS_PLACEHOLDER = [
  "Final list of exclusions will be shared in your official quotation.",
  "Personal expenses, optional activities, and unlisted items apply as per final package terms.",
];

const DEFAULT_TERMS_PLACEHOLDER = [
  "All package details, itineraries, hotel availability, and pricing are subject to confirmation at the time of booking.",
  "Cancellation, rescheduling, and payment policies will be shared in writing before confirmation.",
  "Contact BIG TRAVEL BAZAR on WhatsApp (7764882666) for the finalized customized quotation.",
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    slug: "kashmir-tour-package",
    destination: "Kashmir",
    title: "Kashmir Tour Package",
    category: "Domestic",
    image: "/images/destinations/kashmir.jpg",
    duration: "Duration on Enquiry",
    shortDescription:
      "Explore Srinagar, Dal Lake, and Himalayan valley landscapes. Custom itinerary and quote shared on WhatsApp.",
    itineraryPlaceholder: DEFAULT_ITINERARY_PLACEHOLDERS,
    hotelInfo:
      "Hotel / houseboat category and room details will be provided upon enquiry based on travel dates and budget.",
    transportInfo:
      "Private vehicle / airport transfer details will be shared in your final customized itinerary.",
    inclusions: DEFAULT_INCLUSIONS_PLACEHOLDER,
    exclusions: DEFAULT_EXCLUSIONS_PLACEHOLDER,
    terms: DEFAULT_TERMS_PLACEHOLDER,
  },
  {
    slug: "goa-tour-package",
    destination: "Goa",
    title: "Goa Tour Package",
    category: "Domestic",
    image: "/images/destinations/goa.jpg",
    duration: "Duration on Enquiry",
    shortDescription:
      "Relax across coastal beaches, heritage quarters, and island views. Customized options for couples, families, and groups.",
    itineraryPlaceholder: DEFAULT_ITINERARY_PLACEHOLDERS,
    hotelInfo:
      "Resort or hotel stay details will be confirmed once preferred dates and room count are shared.",
    transportInfo:
      "Airport transfers and local sightseeing vehicle options will be finalized in your quote.",
    inclusions: DEFAULT_INCLUSIONS_PLACEHOLDER,
    exclusions: DEFAULT_EXCLUSIONS_PLACEHOLDER,
    terms: DEFAULT_TERMS_PLACEHOLDER,
  },
  {
    slug: "kerala-tour-package",
    destination: "Kerala",
    title: "Kerala Tour Package",
    category: "Domestic",
    image: "/images/destinations/kerala.jpg",
    duration: "Duration on Enquiry",
    shortDescription:
      "Scenic backwaters, lush greenery, and serene tropical escapes planned around your schedule.",
    itineraryPlaceholder: DEFAULT_ITINERARY_PLACEHOLDERS,
    hotelInfo:
      "Backwater houseboat and resort accommodation details will be provided on enquiry.",
    transportInfo:
      "Chauffeur-driven transfers covering arrival, sightseeing, and departure will be specified in your quote.",
    inclusions: DEFAULT_INCLUSIONS_PLACEHOLDER,
    exclusions: DEFAULT_EXCLUSIONS_PLACEHOLDER,
    terms: DEFAULT_TERMS_PLACEHOLDER,
  },
  {
    slug: "ladakh-tour-package",
    destination: "Ladakh",
    title: "Ladakh Tour Package",
    category: "Domestic",
    image: "/images/destinations/ladakh.jpg",
    duration: "Duration on Enquiry",
    shortDescription:
      "High-altitude turquoise lakes and dramatic mountain passes crafted for adventure and family explorers.",
    itineraryPlaceholder: DEFAULT_ITINERARY_PLACEHOLDERS,
    hotelInfo:
      "Hotel / camp options and acclimatization stays will be confirmed upon enquiry.",
    transportInfo:
      "Route-appropriate SUV / tempo traveller transportation details shared in your customized quote.",
    inclusions: DEFAULT_INCLUSIONS_PLACEHOLDER,
    exclusions: DEFAULT_EXCLUSIONS_PLACEHOLDER,
    terms: DEFAULT_TERMS_PLACEHOLDER,
  },
  {
    slug: "dubai-tour-package",
    destination: "Dubai",
    title: "Dubai Tour Package",
    category: "International",
    image: "/images/destinations/dubai.jpg",
    duration: "Duration on Enquiry",
    shortDescription:
      "Modern skyline landmarks, desert experiences, and global shopping customized for families and business groups.",
    itineraryPlaceholder: DEFAULT_ITINERARY_PLACEHOLDERS,
    hotelInfo:
      "City hotel category, location, and room options will be provided upon enquiry.",
    transportInfo:
      "Airport transfers and sightseeing coach/cab arrangements finalized in your quote.",
    inclusions: DEFAULT_INCLUSIONS_PLACEHOLDER,
    exclusions: DEFAULT_EXCLUSIONS_PLACEHOLDER,
    terms: DEFAULT_TERMS_PLACEHOLDER,
  },
];

export function getPackageBySlug(slug: string): TourPackage | undefined {
  return TOUR_PACKAGES.find((p) => p.slug === slug);
}
