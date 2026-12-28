"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CarFront,
  Compass,
  FileCheck2,
  Mail,
  MapPin,
  MessageCircle,
  Plane,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  SITE_SERVICES,
  WHY_CHOOSE_US,
} from "@/data/site";
import { TOUR_PACKAGES } from "@/data/packages";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { PackageCard } from "./PackageCard";
import { FleetGrid } from "./FleetGrid";

const SERVICE_ICONS: Record<string, React.ElementType> = {
  "flight-booking": Plane,
  "hotel-booking": Building2,
  "tour-packages": Compass,
  "cab-booking": CarFront,
  "passport-assistance": FileCheck2,
};

export function TravelHomeClient() {
  const flightTourWa = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about Flights, Hotels, Tour Packages, or Passport Assistance."
  );

  const flightWa = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about Flight Booking."
  );

  const hotelWa = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about Hotel Booking."
  );

  const cabWa = buildWhatsAppUrl(
    BUSINESS_INFO.cabWhatsapp,
    "Hello BTB Cabs (BIG TRAVEL BAZAR), I would like to enquire about Cab Booking."
  );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#101722]">
      <Navbar />

      <main className="pt-[92px]">
        {/* 1. CINEMATIC FULL-WIDTH TRAVEL HERO */}
        <section className="relative flex min-h-[min(88svh,760px)] items-center overflow-hidden bg-[#101722] text-white">
          <img
            src="/images/destinations/hero-travel.jpg"
            alt="Panoramic coastal travel destination"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101722]/92 via-[#101722]/70 to-[#101722]/25" />

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 py-20 md:px-10">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[680px]"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00B9F2]/40 bg-[#087FE5]/20 px-4 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#00B9F2]">
                <MapPin className="h-3.5 w-3.5 text-[#F5A000]" />
                Patna, Bihar · Complete Travel Solutions
              </span>

              <h1 className="mt-5 text-[clamp(2.45rem,5vw,4.35rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-white">
                Explore the World with{" "}
                <span className="text-[#00B9F2]">BIG TRAVEL</span>{" "}
                <span className="text-[#F5A000]">BAZAR</span>
              </h1>

              <p className="mt-5 max-w-[560px] text-[16.5px] leading-[1.65] text-white/85">
                Your Trusted Partner for Flights, Hotels, Holidays &amp; Travel
                Solutions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#087FE5] px-7 py-3.5 text-[14px] font-bold text-white shadow-[0_14px_30px_rgba(8,127,229,0.38)] transition-all hover:bg-[#00B9F2] hover:text-[#101722] hover:-translate-y-0.5"
                >
                  <span>Explore Packages</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={flightTourWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-7 py-3.5 text-[14px] font-bold text-[#101722] shadow-[0_14px_30px_rgba(245,160,0,0.35)] transition-all hover:bg-[#ffb21a] hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. OUR SERVICES QUICK STRIP */}
        <section className="relative z-20 -mt-10 mx-auto max-w-[1280px] px-5 md:px-10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SITE_SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.id] ?? Compass;
              const isCab = svc.id === "cab-booking";
              return (
                <Link
                  key={svc.id}
                  href={svc.href}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_18px_40px_-24px_rgba(16,23,34,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#087FE5]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F7FA]">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span
                      className={`absolute left-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-xl shadow-md backdrop-blur-sm ${
                        isCab
                          ? "bg-[#F5A000] text-[#101722]"
                          : "bg-[#087FE5] text-white"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h2 className="text-[15.5px] font-bold text-[#101722] group-hover:text-[#087FE5]">
                        {svc.title}
                      </h2>
                      <p className="mt-1 text-[12.5px] leading-[1.5] text-[#526071]">
                        {svc.description}
                      </p>
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold text-[#087FE5]">
                      Open Page <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 3. FEATURED TOUR PACKAGES */}
        <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
                DOMESTIC &amp; INTERNATIONAL
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] text-[#101722]">
                Featured Tour Packages
              </h2>
              <p className="mt-2 max-w-[580px] text-[15px] text-[#526071]">
                Customized holiday packages planned around your dates. Actual
                itineraries, hotel options, and final pricing are shared on
                WhatsApp enquiry.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold text-[#087FE5] hover:underline"
            >
              <span>View All Packages</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TOUR_PACKAGES.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </section>

        {/* 4. POPULAR DESTINATIONS */}
        <section className="bg-[#F4F7FA] py-20">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10">
            <div className="text-center">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
                EXPLORE INDIA &amp; ABROAD
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] text-[#101722]">
                Popular Destinations
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TOUR_PACKAGES.map((dest) => (
                <Link
                  key={dest.slug}
                  href={`/packages/${dest.slug}`}
                  className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#101722] shadow-[0_14px_30px_-18px_rgba(16,23,34,0.28)]"
                >
                  <img
                    src={dest.image}
                    alt={dest.destination}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101722]/85 via-[#101722]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#00B9F2]">
                        {dest.category}
                      </p>
                      <h3 className="text-[22px] font-bold">{dest.destination}</h3>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5A000] text-[#101722] transition-transform group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FLIGHT BOOKING & 6. HOTEL BOOKING SECTIONS */}
        <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-10">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* Flight Booking */}
            <div className="group relative overflow-hidden rounded-3xl bg-[#101722] text-white shadow-[0_24px_56px_-26px_rgba(16,23,34,0.4)]">
              <img
                src="/images/services/flight-booking.jpg"
                alt="Flight Booking"
                className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-8 md:p-10 min-h-[340px]">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#087FE5]/30 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#00B9F2]">
                    <Plane className="h-3.5 w-3.5" />
                    Flight Booking
                  </span>
                  <h2 className="mt-4 text-[30px] font-bold leading-[1.12] tracking-[-0.025em]">
                    Domestic &amp; International Air Tickets
                  </h2>
                  <p className="mt-3 max-w-[440px] text-[14.5px] leading-[1.65] text-white/80">
                    Share your route, travel dates, passengers, and travel class
                    for prompt ticket assistance on WhatsApp (
                    {BUSINESS_INFO.flightTourPhone}).
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/flights"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#087FE5] px-5 py-3 text-[13px] font-bold text-white hover:bg-[#00B9F2] hover:text-[#101722]"
                  >
                    <span>Flight Enquiry Form</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={flightWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5A000] px-5 py-3 text-[13px] font-bold text-[#101722] hover:bg-[#ffb21a]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Hotel Booking */}
            <div className="group relative overflow-hidden rounded-3xl bg-[#101722] text-white shadow-[0_24px_56px_-26px_rgba(16,23,34,0.4)]">
              <img
                src="/images/services/hotel-booking.jpg"
                alt="Hotel Booking"
                className="absolute inset-0 h-full w-full object-cover opacity-35 transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="relative z-10 flex h-full flex-col justify-between p-8 md:p-10 min-h-[340px]">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5A000]/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#F5A000]">
                    <Building2 className="h-3.5 w-3.5" />
                    Hotel Booking
                  </span>
                  <h2 className="mt-4 text-[30px] font-bold leading-[1.12] tracking-[-0.025em]">
                    Comfortable Stays &amp; Holiday Resorts
                  </h2>
                  <p className="mt-3 max-w-[440px] text-[14.5px] leading-[1.65] text-white/80">
                    From budget business rooms to family holiday resorts across
                    India and abroad. Quick room availability enquiries via
                    WhatsApp.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/hotels"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#087FE5] px-5 py-3 text-[13px] font-bold text-white hover:bg-[#00B9F2] hover:text-[#101722]"
                  >
                    <span>Hotel Enquiry Form</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={hotelWa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5A000] px-5 py-3 text-[13px] font-bold text-[#101722] hover:bg-[#ffb21a]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. PREMIUM CAB FLEET SECTION (BTB CABS SECONDARY LOGO) */}
        <section className="bg-[#F4F7FA] py-20">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10">
            <FleetGrid />
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/cabs"
                className="inline-flex items-center gap-2 rounded-xl bg-[#087FE5] px-7 py-3 text-[13.5px] font-bold text-white hover:bg-[#066cc2]"
              >
                <span>Open BTB Cabs Booking Page</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={cabWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-7 py-3 text-[13.5px] font-bold text-[#101722] hover:bg-[#ffb21a]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Cabs ({BUSINESS_INFO.cabPhone})</span>
              </a>
            </div>
          </div>
        </section>

        {/* 8. WHY CHOOSE US */}
        <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-10">
          <div className="text-center">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
              TRUSTED IN PATNA
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] text-[#101722]">
              Why Choose Us
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_12px_28px_-22px_rgba(16,23,34,0.18)]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#087FE5]/12 text-[#087FE5]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[17.5px] font-bold text-[#101722]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#526071]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. CUSTOMER TESTIMONIALS (Honest placeholders — zero invented reviews) */}
        <section className="bg-[#F4F7FA] py-18">
          <div className="mx-auto max-w-[1280px] px-5 md:px-10 text-center">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
              TRAVELLER FEEDBACK
            </p>
            <h2 className="mt-2 text-[clamp(1.9rem,3.2vw,2.7rem)] font-bold tracking-[-0.03em] text-[#101722]">
              Customer Testimonials
            </h2>
            <p className="mx-auto mt-2 max-w-[540px] text-[14.5px] text-[#526071]">
              Verified traveller reviews from our Patna customers will be added
              here shortly.
            </p>

            <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-6 text-left"
                >
                  <div className="flex gap-1 text-[#F5A000]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-4 w-4" strokeWidth={1.8} />
                    ))}
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.6] text-[#7C8999] italic">
                    Verified customer review placeholder #{slot} — to be updated
                    with actual client feedback.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. CONTACT & OFFICE LOCATION */}
        <section className="mx-auto max-w-[1280px] px-5 py-20 md:px-10">
          <div className="overflow-hidden rounded-3xl bg-[#101722] p-8 text-white md:p-12">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#00B9F2]">
                  VISIT OR MESSAGE US
                </p>
                <h2 className="mt-2 text-[clamp(2rem,3.4vw,2.8rem)] font-bold tracking-[-0.03em]">
                  Plan Your Next Trip with{" "}
                  <span className="text-[#00B9F2]">BIG TRAVEL</span>{" "}
                  <span className="text-[#F5A000]">BAZAR</span>
                </h2>
                <div className="mt-5 space-y-2.5 text-[14.5px] text-white/80">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-[#F5A000]" />
                    <span>{BUSINESS_INFO.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4.5 w-4.5 shrink-0 text-[#00B9F2]" />
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="hover:text-[#00B9F2]"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow BIG TRAVEL BAZAR on Facebook"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-white/85 transition-colors hover:border-[#00B9F2]/50 hover:bg-[#00B9F2]/10 hover:text-[#00B9F2]"
                  >
                    <svg
                      className="h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow BIG TRAVEL BAZAR on Instagram"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-[13px] font-medium text-white/85 transition-colors hover:border-[#F5A000]/50 hover:bg-[#F5A000]/10 hover:text-[#F5A000]"
                  >
                    <svg
                      className="h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3">
                <a
                  href={flightTourWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#087FE5] px-6 py-3.5 text-[13.5px] font-bold text-white hover:bg-[#00B9F2] hover:text-[#101722]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    WhatsApp Flight &amp; Tour ({BUSINESS_INFO.flightTourPhone})
                  </span>
                </a>
                <a
                  href={cabWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5A000] px-6 py-3.5 text-[13.5px] font-bold text-[#101722] hover:bg-[#ffb21a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp BTB Cabs ({BUSINESS_INFO.cabPhone})</span>
                </a>
                <Link
                  href="/passport"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 px-6 py-3 text-[13px] font-semibold text-white hover:bg-white/10"
                >
                  <span>Passport Assistance Info</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
