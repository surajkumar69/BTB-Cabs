import type { Metadata } from "next";
import { Compass, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PackagesPageClient } from "@/components/PackagesPageClient";
import { ServiceEnquiryForm } from "@/components/ServiceEnquiryForm";

export const metadata: Metadata = {
  title: `Domestic & International Tour Packages — ${BUSINESS_INFO.name}`,
  description:
    "Explore Domestic and International tour packages from Patna with BIG TRAVEL BAZAR. Request customized itineraries and quotes on WhatsApp: 7764882666.",
};

export default function PackagesPage() {
  const waUrl = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about a customized Tour Package."
  );

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Navbar />

      <main className="pt-[92px]">
        <section className="relative overflow-hidden bg-[#101722] text-white">
          <img
            src="/images/destinations/hero-travel.jpg"
            alt="Tour package travel coastline"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-22">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#087FE5]/25 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#00B9F2]">
              <Compass className="h-3.5 w-3.5" />
              Domestic &amp; International Holidays
            </span>
            <h1 className="mt-4 text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Tour Packages
            </h1>
            <p className="mt-4 max-w-[620px] text-[15.5px] leading-[1.65] text-white/80">
              All itineraries, hotel stays, and pricing are customized to your
              dates and shared officially on enquiry — no hidden charges or
              placeholder quotes treated as final prices.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-6 py-3 text-[13.5px] font-bold text-[#101722] hover:bg-[#ffb21a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Custom Package on WhatsApp</span>
            </a>
          </div>
        </section>

        <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-10">
          <PackagesPageClient />
        </section>

        <section className="mx-auto max-w-[920px] px-5 pb-16 md:px-10">
          <div className="text-center mb-6">
            <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#101722]">
              Request a Custom Tour Quotation
            </h2>
            <p className="mt-2 text-[14.5px] text-[#526071]">
              Share your destination, travel dates, and group size — sent
              directly to WhatsApp{" "}
              <strong className="text-[#087FE5] tabular-nums">
                {BUSINESS_INFO.flightTourPhone}
              </strong>
              .
            </p>
          </div>
          <ServiceEnquiryForm service="tour-packages" />
        </section>
      </main>

      <Footer />
    </div>
  );
}
