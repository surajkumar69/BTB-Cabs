import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceEnquiryForm } from "@/components/ServiceEnquiryForm";
import { CheckCircle2, MessageCircle, Plane } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: `Flight Booking — ${BUSINESS_INFO.name} | Patna`,
  description:
    "Enquire for domestic and international flight bookings from Patna with BIG TRAVEL BAZAR. Direct WhatsApp assistance on 7764882666.",
};

export default function FlightsPage() {
  const waUrl = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about Flight Booking."
  );

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Navbar />

      <main className="pt-[92px]">
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-[#101722] text-white">
          <img
            src="/images/destinations/hero-travel.jpg"
            alt="Commercial airplane flying over blue coastal horizon"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#087FE5]/25 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#00B9F2]">
              <Plane className="h-3.5 w-3.5" />
              Domestic &amp; International Air Tickets
            </span>
            <h1 className="mt-4 text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Flight Booking with{" "}
              <span className="text-[#00B9F2]">BIG TRAVEL</span>{" "}
              <span className="text-[#F5A000]">BAZAR</span>
            </h1>
            <p className="mt-4 max-w-[580px] text-[15.5px] leading-[1.65] text-white/80">
              Share your route, travel dates, passenger count, and cabin class
              below. Our Patna Flight Desk ({BUSINESS_INFO.flightTourPhone}) will
              respond directly on WhatsApp with available flight options.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-6 py-3 text-[13.5px] font-bold text-[#101722] hover:bg-[#ffb21a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Quick WhatsApp Enquiry</span>
            </a>
          </div>
        </section>

        {/* Form + Highlights */}
        <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-10 md:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#101722]">
                Flight Booking Enquiry Form
              </h2>
              <p className="mt-1.5 mb-6 text-[14px] text-[#526071]">
                Submitted directly to our Flight &amp; Tour WhatsApp desk:{" "}
                <strong className="text-[#087FE5] tabular-nums">
                  {BUSINESS_INFO.flightTourPhone}
                </strong>
                .
              </p>
              <ServiceEnquiryForm service="flight-booking" />
            </div>

            <aside className="lg:col-span-5 space-y-5 lg:mt-16">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="text-[18px] font-bold text-[#101722]">
                  Flight Desk Highlights
                </h3>
                <ul className="mt-4 space-y-3 text-[14px] text-[#526071]">
                  {[
                    "Domestic & international routes from Patna (PAT) and major Indian airports",
                    "One-way, round-trip, and group flight enquiries",
                    "Economy, Premium Economy, Business, and First Class options",
                    "Direct WhatsApp support before and after ticket confirmation",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#087FE5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#101722] p-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00B9F2]">
                  Patna Office
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/80">
                  {BUSINESS_INFO.address}
                </p>
                <p className="mt-3 text-[13.5px] font-semibold text-[#F5A000] tabular-nums">
                  Flight &amp; Tour Desk: {BUSINESS_INFO.flightTourPhone}
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
