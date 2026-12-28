import React from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  SITE_SERVICES,
} from "@/data/site";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const flightWa = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about Flights, Hotels, Tour Packages, or Passport Assistance."
  );

  const cabWa = buildWhatsAppUrl(
    BUSINESS_INFO.cabWhatsapp,
    "Hello BTB Cabs (BIG TRAVEL BAZAR), I would like to enquire about Cab Booking."
  );

  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-[#101722] text-white pt-14 pb-10"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="BIG TRAVEL BAZAR">
              <BrandLogo variant="main" height={110} />
            </Link>
            <p className="text-[13.5px] leading-[1.65] text-white/75 max-w-[340px]">
              Your trusted Patna travel partner for Flight Booking, Hotel Booking,
              Domestic &amp; International Tour Packages, Passport Assistance, and
              BTB Cabs transportation.
            </p>
            <a
              href={BUSINESS_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-[13px] leading-[1.6] text-white/80 hover:text-white transition-colors"
            >
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#F5A000]" />
              <span>{BUSINESS_INFO.address}</span>
            </a>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="flex items-center gap-2.5 text-[13px] text-white/80 hover:text-[#00B9F2] transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#00B9F2]" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
          </div>

          {/* Services Column */}
          <div className="md:col-span-4 md:pl-8">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#00B9F2]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/80">
              {SITE_SERVICES.map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={svc.href}
                    className="hover:text-[#F5A000] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* WhatsApp Enquiry Column (No Call Now buttons) */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#F5A000]">
              WhatsApp Desks
            </h3>
            <div className="space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#00B9F2]">
                  Flight Booking &amp; Tour Packages
                </p>
                <p className="mt-0.5 text-[16px] font-bold tabular-nums text-white">
                  {BUSINESS_INFO.flightTourPhone}
                </p>
                <a
                  href={flightWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#087FE5] px-3.5 py-2 text-[12px] font-bold text-white transition-colors hover:bg-[#00B9F2] hover:text-[#101722]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Flight &amp; Tour</span>
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#F5A000]">
                  Cab Booking (BTB Cabs)
                </p>
                <p className="mt-0.5 text-[16px] font-bold tabular-nums text-white">
                  {BUSINESS_INFO.cabPhone}
                </p>
                <a
                  href={cabWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#F5A000] px-3.5 py-2 text-[12px] font-bold text-[#101722] transition-colors hover:bg-[#ffb21a]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp BTB Cabs</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-[12px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.city}</p>
        </div>
      </div>
    </footer>
  );
}
