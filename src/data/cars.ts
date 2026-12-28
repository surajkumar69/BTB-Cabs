export type CarCategory =
  | "All"
  | "Sedan"
  | "SUV"
  | "MPV"
  | "Group"
  | "Premium";

export type CarBrand =
  | "Toyota"
  | "Maruti Suzuki"
  | "Kia"
  | "Mahindra"
  | "Hyundai"
  | "Tata"
  | "Force";

export type TravelServiceId =
  | "flight-booking"
  | "hotel-booking"
  | "tour-packages"
  | "cab-booking"
  | "passport-assistance";

export interface TravelService {
  id: TravelServiceId;
  title: string;
  shortTitle: string;
  description: string;
  phone: string;
  whatsapp: string;
  deskLabel: string;
  whatsappMessage: string;
}

export interface RentalCar {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brand: CarBrand;
  category: Exclude<CarCategory, "All">;
  categories: Exclude<CarCategory, "All">[];
  /** Verified seating capacity label (only exact verified values or generic label where configurations vary) */
  seatingLabel: string;
  /** Optional short numeric seat value shown in specs table when verified */
  verifiedSeats?: string;
  fuelType: string;
  transmission: string;
  airConditioning: string;
  luggageCapacity: string;
  image: string;
  /** Seamless pure-white side-profile render used in the Hero 3D stage */
  heroImage?: string;
  tagline: string;
  description: string;
  highlights: string[];
  featuredRow?: 1 | 2 | 3;
}

export const BUSINESS_INFO = {
  name: "BIG TRAVEL BAZAR",
  shortName: "BTB Cabs",
  city: "Patna",
  address: "1st Floor, Big Travel Bazar, Ramnagar Road, Near NIFT, Patna – 800001.",
  email: "bigtravelbazar@gmail.com",
  flightTourPhone: "7764882666",
  flightTourPhoneFormatted: "+91 7764882666",
  flightTourWhatsapp: "917764882666",
  cabPhone: "9693136600",
  cabPhoneFormatted: "+91 9693136600",
  cabWhatsapp: "919693136600",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Ramnagar+Road+Near+NIFT+Patna+800001",
  facebookUrl: "https://www.facebook.com/bigtravelbazarbtb",
  instagramUrl: "https://www.instagram.com/bigtravelbazarbtb/",
} as const;

export function buildWhatsAppUrl(phoneWithCountryCode: string, message: string): string {
  return `https://wa.me/${phoneWithCountryCode}?text=${encodeURIComponent(message)}`;
}

export function getServiceWhatsAppNumber(serviceId: TravelServiceId): string {
  return serviceId === "cab-booking"
    ? BUSINESS_INFO.cabWhatsapp
    : BUSINESS_INFO.flightTourWhatsapp;
}

export function getServicePhone(serviceId: TravelServiceId): string {
  return serviceId === "cab-booking"
    ? BUSINESS_INFO.cabPhone
    : BUSINESS_INFO.flightTourPhone;
}

export const TRAVEL_SERVICES: TravelService[] = [
  {
    id: "flight-booking",
    title: "Flight Booking",
    shortTitle: "Flights",
    description:
      "Domestic and international air tickets from Patna and across India with quick confirmation and dedicated support.",
    phone: BUSINESS_INFO.flightTourPhone,
    whatsapp: BUSINESS_INFO.flightTourWhatsapp,
    deskLabel: "Flight & Tour Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I would like to enquire about Flight Booking. Please share available options and fares.",
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking",
    shortTitle: "Hotels",
    description:
      "Comfortable stays from budget hotels to premium resorts tailored for family trips, pilgrims, and business travel.",
    phone: BUSINESS_INFO.flightTourPhone,
    whatsapp: BUSINESS_INFO.flightTourWhatsapp,
    deskLabel: "Flight & Tour Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I would like to enquire about Hotel Booking. Please help me with room availability and rates.",
  },
  {
    id: "tour-packages",
    title: "Tour Packages",
    shortTitle: "Tours",
    description:
      "Customized domestic and international holiday itineraries covering sightseeing, stays, and smooth local transfers.",
    phone: BUSINESS_INFO.flightTourPhone,
    whatsapp: BUSINESS_INFO.flightTourWhatsapp,
    deskLabel: "Flight & Tour Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I am interested in your Tour Packages. Please share customized itinerary details.",
  },
  {
    id: "cab-booking",
    title: "Cab Booking",
    shortTitle: "Cabs",
    description:
      "Airport pickups, local Patna rides, wedding convoys, and outstation cabs with clean vehicles and experienced drivers.",
    phone: BUSINESS_INFO.cabPhone,
    whatsapp: BUSINESS_INFO.cabWhatsapp,
    deskLabel: "Cab Booking Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I would like to book a cab. Please share availability and tariff details.",
  },
  {
    id: "passport-assistance",
    title: "Passport Assistance",
    shortTitle: "Passport",
    description:
      "Guided help for new passport applications, renewals, slot booking, and document verification at our Patna office.",
    phone: BUSINESS_INFO.flightTourPhone,
    whatsapp: BUSINESS_INFO.flightTourWhatsapp,
    deskLabel: "Travel Assistance Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I need Passport Assistance. Please guide me with the process and required documents.",
  },
];

export const PICKUP_CITIES = [
  "Patna",
  "Patna Airport (Jay Prakash Narayan)",
  "Gaya / Bodh Gaya",
  "Rajgir / Nalanda",
  "Muzaffarpur",
  "Bhagalpur",
  "Darbhanga",
  "Ranchi",
  "Varanasi",
  "Outstation / Custom Route",
];

export const RENTAL_CARS: RentalCar[] = [
  {
    id: "innova-hycross",
    slug: "innova-hycross",
    name: "Innova Hycross",
    shortName: "Innova Hycross",
    brand: "Toyota",
    category: "Premium",
    categories: ["MPV", "SUV", "Premium"],
    seatingLabel: "7 / 8 Seats",
    verifiedSeats: "7 / 8",
    fuelType: "Strong Hybrid / Petrol",
    transmission: "Automatic",
    airConditioning: "Dual-Zone Auto AC + Rear Vents",
    luggageCapacity: "Generous expandable boot",
    image: "/images/cars/innova-hycross.jpg",
    heroImage: "/images/cars/innova-hycross-cutout.webp",
    tagline: "Flagship executive MPV comfort for long-distance journeys",
    description:
      "Experience whisper-quiet refinement and spacious SUV-inspired styling in the Toyota Innova Hycross. Ideal for corporate travel, VIP airport pickups in Patna, and relaxed family outstation tours.",
    highlights: [
      "Spacious three-row cabin with rear AC cooling",
      "Smooth automatic ride ideal for highways",
      "Ideal for executive & family long-distance travel",
      "Clean, well-maintained vehicle with experienced driver",
    ],
    featuredRow: 1,
  },
  {
    id: "innova-crysta",
    slug: "innova-crysta",
    name: "Innova Crysta",
    shortName: "Innova Crysta",
    brand: "Toyota",
    category: "Premium",
    categories: ["MPV", "Premium"],
    seatingLabel: "7 / 8 Seats",
    verifiedSeats: "7 / 8",
    fuelType: "Diesel",
    transmission: "Manual",
    airConditioning: "All-Row AC with Rear Controls",
    luggageCapacity: "Spacious foldable 3rd row",
    image: "/images/cars/innova-crysta.jpg",
    tagline: "Trusted highway cruiser for family tours and corporate delegations",
    description:
      "A benchmark across Bihar and India for reliability and comfort, the Toyota Innova Crysta handles Patna airport transfers, weddings, and multi-day outstation trips with effortless ease.",
    highlights: [
      "Powerful diesel highway performance",
      "Plush middle-row seating for long journeys",
      "Independent rear AC blower controls",
      "Proven dependability for outstation routes",
    ],
    featuredRow: 1,
  },
  {
    id: "toyota-fortuner",
    slug: "toyota-fortuner",
    name: "Toyota Fortuner",
    shortName: "Toyota Fortuner",
    brand: "Toyota",
    category: "SUV",
    categories: ["SUV", "Premium"],
    seatingLabel: "7 Seats",
    verifiedSeats: "7",
    fuelType: "Diesel / Petrol",
    transmission: "Manual / Automatic",
    airConditioning: "Dual-Zone Climate AC + Rear Vents",
    luggageCapacity: "Expandable SUV luggage bay",
    image: "/images/cars/toyota-fortuner.jpg",
    tagline: "Commanding luxury SUV for VIP movements, weddings, and tours",
    description:
      "Arrive with unmistakable presence in our Toyota Fortuner. Popular for VIP corporate delegations, wedding entourages, and comfortable long-distance road trips across Bihar and neighbouring states.",
    highlights: [
      "Bold road presence & spacious luxury interior",
      "High ground clearance for all road conditions",
      "Preferred for weddings & executive delegations",
      "Dual-zone climate control across rows",
    ],
    featuredRow: 1,
  },
  {
    id: "tempo-traveller",
    slug: "tempo-traveller",
    name: "Tempo Traveller",
    shortName: "Tempo Traveller",
    brand: "Force",
    category: "Group",
    categories: ["Group"],
    seatingLabel: "Multiple Options",
    verifiedSeats: "On Enquiry",
    fuelType: "Diesel",
    transmission: "Manual",
    airConditioning: "High-Capacity Roof AC",
    luggageCapacity: "Dedicated rear luggage space",
    image: "/images/cars/tempo-traveller.jpg",
    tagline: "Spacious group travel coach for family tours, pilgrimages, and events",
    description:
      "Built for group travel across Patna, Bodh Gaya, Rajgir, Varanasi, and multi-day outstation tours. Seating configuration depends on the available vehicle — contact our Cab Booking desk to confirm the right size for your group.",
    highlights: [
      "Comfortable push-back seats for group journeys",
      "Ideal for wedding guests & pilgrimage circuits",
      "High cabin roof for effortless passenger movement",
      "Confirm exact seating configuration on WhatsApp",
    ],
    featuredRow: 2,
  },
  {
    id: "mahindra-scorpio",
    slug: "mahindra-scorpio",
    name: "Mahindra Scorpio",
    shortName: "Mahindra Scorpio",
    brand: "Mahindra",
    category: "SUV",
    categories: ["SUV"],
    seatingLabel: "7 Seats",
    verifiedSeats: "7",
    fuelType: "Diesel",
    transmission: "Manual / Automatic",
    airConditioning: "Powerful Cabin AC + Rear Vents",
    luggageCapacity: "Flexible SUV storage",
    image: "/images/cars/mahindra-scorpio.jpg",
    tagline: "Rugged, commanding SUV suited for Bihar highways and weddings",
    description:
      "With sturdy suspension and strong highway pull, the Mahindra Scorpio is a favourite across Patna for outstation trips, weddings, rural routes, and family travel.",
    highlights: [
      "Strong suspension tuned for varied Indian roads",
      "Commanding upright driving posture",
      "Spacious cabin built for long highway drives",
      "Popular choice for events & outstation travel",
    ],
    featuredRow: 2,
  },
  {
    id: "kia-carens",
    slug: "kia-carens",
    name: "Kia Carens",
    shortName: "Kia Carens",
    brand: "Kia",
    category: "MPV",
    categories: ["MPV", "Premium"],
    seatingLabel: "6 / 7 Seats",
    verifiedSeats: "6 / 7",
    fuelType: "Petrol / Diesel",
    transmission: "Manual / Automatic",
    airConditioning: "Roof-Diffused Rear AC Vents",
    luggageCapacity: "Fold-flat 3rd row space",
    image: "/images/cars/kia-carens.jpg",
    tagline: "Modern three-row sophistication crafted for comfortable family rides",
    description:
      "The Kia Carens offers stylish design, quiet cabin insulation, roof-mounted air vents across all three rows, and effortless ingress for families and business guests travelling in and around Patna.",
    highlights: [
      "Roof-mounted AC vents for all three rows",
      "Smooth ride comfort for city & highway travel",
      "Thoughtful storage & spacious legroom",
      "Ideal for airport pickups & family tours",
    ],
    featuredRow: 2,
  },
  {
    id: "maruti-ertiga",
    slug: "maruti-ertiga",
    name: "Maruti Ertiga",
    shortName: "Maruti Ertiga",
    brand: "Maruti Suzuki",
    category: "MPV",
    categories: ["MPV"],
    seatingLabel: "7 Seats",
    verifiedSeats: "7",
    fuelType: "Petrol / CNG",
    transmission: "Manual / Automatic",
    airConditioning: "Front AC + Roof Rear Vents",
    luggageCapacity: "Expandable with foldable 3rd row",
    image: "/images/cars/ertiga.jpg",
    tagline: "Practical family 7-seater offering smooth comfort and value",
    description:
      "Ideal for extended families, railway station transfers, and weekend outstation journeys, the Maruti Ertiga combines spacious seating with reliable cooling and comfortable ride quality.",
    highlights: [
      "Flexible three-row family seating",
      "Rear roof AC vents for summer comfort",
      "Economical choice for outstation journeys",
      "Smooth handling for Patna city traffic",
    ],
    featuredRow: 2,
  },
  {
    id: "maruti-xl6",
    slug: "maruti-xl6",
    name: "Maruti XL6",
    shortName: "Maruti XL6",
    brand: "Maruti Suzuki",
    category: "MPV",
    categories: ["MPV", "Premium"],
    seatingLabel: "6 Seats",
    verifiedSeats: "6",
    fuelType: "Petrol / CNG",
    transmission: "Manual / Automatic",
    airConditioning: "Auto AC + Roof Rear Vents",
    luggageCapacity: "Flexible 6-seater luggage bay",
    image: "/images/cars/maruti-xl6.jpg",
    tagline: "Executive 6-seater MPV featuring plush captain seats",
    description:
      "Designed for refined group comfort, the Maruti XL6 adds SUV-inspired styling and dedicated middle-row captain seats — a great choice for business guests and small families heading out of Patna.",
    highlights: [
      "Plush middle-row captain seating",
      "Spacious 6-seat cabin layout",
      "Effective roof-mounted rear cooling",
      "Ideal for corporate & family outstation trips",
    ],
    featuredRow: 3,
  },
  {
    id: "maruti-dzire",
    slug: "maruti-dzire",
    name: "Maruti Dzire",
    shortName: "Maruti Dzire",
    brand: "Maruti Suzuki",
    category: "Sedan",
    categories: ["Sedan"],
    seatingLabel: "5 Seats",
    verifiedSeats: "5",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    airConditioning: "AC with Rear Vents",
    luggageCapacity: "Generous sedan boot",
    image: "/images/cars/swift-dzire.jpg",
    tagline: "Dependable everyday sedan for airport runs and city travel",
    description:
      "Clean, economical, and comfortable in the back seat, the Maruti Dzire is Patna’s most popular cab for airport transfers, office commutes, and quick intercity trips.",
    highlights: [
      "Dedicated sedan boot for suitcases",
      "Comfortable rear seat with armrest",
      "Prompt pickup for Patna airport & stations",
      "Ideal for solo, couple, and corporate rides",
    ],
    featuredRow: 3,
  },
  {
    id: "hyundai-aura",
    slug: "hyundai-aura",
    name: "Hyundai Aura",
    shortName: "Hyundai Aura",
    brand: "Hyundai",
    category: "Sedan",
    categories: ["Sedan"],
    seatingLabel: "5 Seats",
    verifiedSeats: "5",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    airConditioning: "AC with Rear Vents",
    luggageCapacity: "Spacious compact sedan boot",
    image: "/images/cars/hyundai-aura.jpg",
    tagline: "Refined compact sedan for smooth city and airport commutes",
    description:
      "Modern cabin refinement, quiet suspension, and dedicated rear AC vents make the Hyundai Aura a comfortable everyday sedan for local rides and outstation errands from Patna.",
    highlights: [
      "Quiet, well-cushioned rear cabin",
      "Rear AC vents for comfortable summer rides",
      "Ample trunk space for travel bags",
      "Great value for local & intercity bookings",
    ],
    featuredRow: 3,
  },
  {
    id: "tata-tigor",
    slug: "tata-tigor",
    name: "Tata Tigor",
    shortName: "Tata Tigor",
    brand: "Tata",
    category: "Sedan",
    categories: ["Sedan"],
    seatingLabel: "5 Seats",
    verifiedSeats: "5",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    airConditioning: "Automatic / Manual AC",
    luggageCapacity: "Generous 419 L sedan boot",
    image: "/images/cars/tata-tigor.jpg",
    tagline: "Solid, safe compact sedan with spacious boot capacity",
    description:
      "Engineered with sturdy build quality and a generous trunk, the Tata Tigor delivers a reassuring, comfortable ride for airport drops, daily Patna hires, and highway trips.",
    highlights: [
      "Reassuring build quality & stable highway ride",
      "Generous boot capacity for luggage",
      "Smooth suspension for city commutes",
      "Reliable sedan option for everyday travel",
    ],
    featuredRow: 3,
  },
];

export const FLEET_CATEGORIES: CarCategory[] = [
  "All",
  "Sedan",
  "SUV",
  "MPV",
  "Group",
  "Premium",
];

export function getCarBySlug(slug: string): RentalCar | undefined {
  return RENTAL_CARS.find((car) => car.slug === slug);
}

export function getCarById(id: string): RentalCar | undefined {
  return RENTAL_CARS.find((car) => car.id === id);
}

export function getCarWhatsAppUrl(car: RentalCar): string {
  return buildWhatsAppUrl(
    BUSINESS_INFO.cabWhatsapp,
    `Hello BIG TRAVEL BAZAR, I would like to book the ${car.name}. Please share availability and tariff details.`
  );
}
