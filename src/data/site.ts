export const BUSINESS_INFO = {
  name: "BIG TRAVEL BAZAR",
  cabBrand: "BTB Cabs",
  city: "Patna, Bihar",
  address:
    "1st Floor, Big Travel Bazar, Ramnagar Road, Near NIFT, Patna – 800001.",
  email: "bigtravelbazar@gmail.com",
  flightTourPhone: "7764882666",
  flightTourWhatsapp: "917764882666",
  cabPhone: "9693136600",
  cabWhatsapp: "919693136600",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Ramnagar+Road+Near+NIFT+Patna+800001",
  facebookUrl: "https://www.facebook.com/bigtravelbazarbtb",
  instagramUrl: "https://www.instagram.com/bigtravelbazarbtb/",
  mainLogo: "/images/big-travel-bazar-logo-transparent.png",
  cabLogo: "/images/btb-cabs-logo-transparent.png",
} as const;

export function buildWhatsAppUrl(
  phoneWithCountryCode: string,
  message: string
): string {
  return `https://wa.me/${phoneWithCountryCode}?text=${encodeURIComponent(message)}`;
}

export interface SiteService {
  id:
    | "flight-booking"
    | "hotel-booking"
    | "tour-packages"
    | "cab-booking"
    | "passport-assistance";
  title: string;
  shortTitle: string;
  href: string;
  image: string;
  description: string;
  phone: string;
  whatsapp: string;
  deskLabel: string;
  whatsappMessage: string;
}

export const SITE_SERVICES: SiteService[] = [
  {
    id: "flight-booking",
    title: "Flight Booking",
    shortTitle: "Flights",
    href: "/flights",
    image: "/images/services/flight-booking.jpg",
    description:
      "Domestic and international air ticket enquiries with quick assistance and transparent fare quotes on WhatsApp.",
    phone: BUSINESS_INFO.flightTourPhone,
    whatsapp: BUSINESS_INFO.flightTourWhatsapp,
    deskLabel: "Flight & Tour Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I would like to enquire about Flight Booking. Please share available flight options.",
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking",
    shortTitle: "Hotels",
    href: "/hotels",
    image: "/images/services/hotel-booking.jpg",
    description:
      "Stays ranging from comfortable budget hotels to premium resorts tailored to your travel dates and preference.",
    phone: BUSINESS_INFO.flightTourPhone,
    whatsapp: BUSINESS_INFO.flightTourWhatsapp,
    deskLabel: "Flight & Tour Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I would like to enquire about Hotel Booking. Please help me with suitable stays.",
  },
  {
    id: "tour-packages",
    title: "Tour Packages",
    shortTitle: "Packages",
    href: "/packages",
    image: "/images/destinations/kashmir.jpg",
    description:
      "Domestic and international holiday packages customized for families, couples, groups, and pilgrimages.",
    phone: BUSINESS_INFO.flightTourPhone,
    whatsapp: BUSINESS_INFO.flightTourWhatsapp,
    deskLabel: "Flight & Tour Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I would like to enquire about Domestic & International Tour Packages.",
  },
  {
    id: "cab-booking",
    title: "Cab Booking",
    shortTitle: "Cabs",
    href: "/cabs",
    image: "/images/cars/innova-hycross.jpg",
    description:
      "Local Patna rides, airport transfers, weddings, and outstation travel powered by our BTB Cabs fleet.",
    phone: BUSINESS_INFO.cabPhone,
    whatsapp: BUSINESS_INFO.cabWhatsapp,
    deskLabel: "BTB Cabs Desk",
    whatsappMessage:
      "Hello BTB Cabs (BIG TRAVEL BAZAR), I would like to enquire about Cab Booking.",
  },
  {
    id: "passport-assistance",
    title: "Passport Assistance",
    shortTitle: "Passport",
    href: "/passport",
    image: "/images/services/passport-assistance.jpg",
    description:
      "Guided help for new passport applications, renewals, and document checklists at our Patna office.",
    phone: BUSINESS_INFO.flightTourPhone,
    whatsapp: BUSINESS_INFO.flightTourWhatsapp,
    deskLabel: "Travel Assistance Desk",
    whatsappMessage:
      "Hello BIG TRAVEL BAZAR, I need Passport Assistance (application/renewal/document guidance).",
  },
];

export const MAIN_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Flights", href: "/flights" },
  { label: "Hotels", href: "/hotels" },
  { label: "Packages", href: "/packages" },
  { label: "Cabs", href: "/cabs" },
  { label: "Passport", href: "/passport" },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Dedicated Service Desks",
    description:
      "Separate WhatsApp desks for Flight & Tour Packages (7764882666) and BTB Cabs (9693136600) ensure faster replies.",
  },
  {
    title: "Complete Travel Solutions",
    description:
      "Flights, hotels, customized holiday packages, cabs, and passport guidance under one roof in Patna.",
  },
  {
    title: "Local Patna Office",
    description:
      "Walk in for face-to-face planning at 1st Floor, Ramnagar Road, Near NIFT, Patna – 800001.",
  },
  {
    title: "Verified Cab Fleet",
    description:
      "Eleven vehicle options from compact sedans to Tempo Traveller for solo, family, corporate, and group travel.",
  },
] as const;
