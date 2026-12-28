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
              <BrandLogo variant="main" height={76} />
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
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow BIG TRAVEL BAZAR on Facebook"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[12.5px] font-medium text-white/85 transition-colors hover:border-[#00B9F2]/50 hover:bg-[#00B9F2]/10 hover:text-[#00B9F2]"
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
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-[12.5px] font-medium text-white/85 transition-colors hover:border-[#F5A000]/50 hover:bg-[#F5A000]/10 hover:text-[#F5A000]"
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
