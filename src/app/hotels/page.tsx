import type { Metadata } from "next";
import { Building2, CheckCircle2, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/site";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceEnquiryForm } from "@/components/ServiceEnquiryForm";

export const metadata: Metadata = {
  title: `Hotel Booking — ${BUSINESS_INFO.name} | Patna`,
  description:
    "Enquire for budget hotels, family stays, and luxury resorts in India and abroad with BIG TRAVEL BAZAR. WhatsApp: 7764882666.",
};

export default function HotelsPage() {
  const waUrl = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about Hotel Booking."
  );

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Navbar />

      <main className="pt-[92px]">
        <section className="relative overflow-hidden bg-[#101722] text-white">
          <img
            src="/images/services/hotel-booking.jpg"
            alt="Luxury beachfront resort with glowing infinity pool at sunset"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />
          <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#087FE5]/25 px-3.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#00B9F2]">
              <Building2 className="h-3.5 w-3.5" />
              Stays Across India &amp; Worldwide
            </span>
            <h1 className="mt-4 text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em]">
              Hotel Booking Enquiries
            </h1>
            <p className="mt-4 max-w-[580px] text-[15.5px] leading-[1.65] text-white/80">
              Tell us your destination, travel dates, room count, and stay
              preference. Our travel desk shares curated options matching your
              budget directly on WhatsApp.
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

        <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-10 md:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#101722]">
                Hotel Enquiry Form
              </h2>
              <p className="mt-1.5 mb-6 text-[14px] text-[#526071]">
                Enquiries go directly to{" "}
                <strong className="text-[#087FE5] tabular-nums">
                  {BUSINESS_INFO.flightTourPhone}
                </strong>{" "}
                on WhatsApp.
              </p>
              <ServiceEnquiryForm service="hotel-booking" />
            </div>

            <aside className="lg:col-span-5 space-y-5 lg:mt-16">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <h3 className="text-[18px] font-bold text-[#101722]">
                  Stay Options We Arrange
                </h3>
                <ul className="mt-4 space-y-3 text-[14px] text-[#526071]">
                  {[
                    "Comfortable budget & standard business hotels",
                    "3-star, 4-star, and 5-star city hotels",
                    "Family & holiday resorts across tourist destinations",
                    "Group room blocks for weddings and corporate travel",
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
                  Office Address
                </p>
                <p className="mt-2 text-[14px] leading-[1.6] text-white/80">
                  {BUSINESS_INFO.address}
                </p>
                <p className="mt-3 text-[13.5px] font-semibold text-[#F5A000] tabular-nums">
                  Email: {BUSINESS_INFO.email}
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
