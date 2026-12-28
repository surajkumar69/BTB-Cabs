"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check, Mail, MapPin, Phone } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/cars";
import { BrandLogo } from "./BrandLogo";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [enquiryText, setEnquiryText] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cols = footerRef.current?.querySelectorAll(".footer-col-reveal");
      if (cols && cols.length > 0) {
        gsap.from(cols, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const message = enquiryText.trim()
      ? `Hello BIG TRAVEL BAZAR, ${enquiryText.trim()}`
      : "Hello BIG TRAVEL BAZAR, I would like to enquire about your travel and cab services.";
    window.open(
      buildWhatsAppUrl(BUSINESS_INFO.flightTourWhatsapp, message),
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
    setEnquiryText("");
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="bg-[#101722] text-white pt-14 pb-16 mt-6"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Column 1: Logo + Address + Email */}
          <div className="footer-col-reveal md:col-span-4 space-y-4">
            <Link
              href="/"
              aria-label="BIG TRAVEL BAZAR Home"
              className="inline-flex items-center gap-3"
            >
              <BrandLogo height={40} withFrame={false} />
            </Link>
            <p className="text-[14px] font-bold tracking-[-0.01em] text-white">
              <span className="text-[#00B9F2]">BIG TRAVEL</span>{" "}
              <span className="text-[#F5A000]">BAZAR</span>
            </p>
            <a
              href={BUSINESS_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-[13px] leading-[1.6] text-white/75 hover:text-white transition-colors"
            >
              <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#F5A000]" />
              <span>{BUSINESS_INFO.address}</span>
            </a>
            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="flex items-center gap-2.5 text-[13px] text-white/75 hover:text-[#00B9F2] transition-colors"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#00B9F2]" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
          </div>

          {/* Column 2: Navigation & Direct Contact Numbers */}
          <div className="footer-col-reveal md:col-span-4 flex flex-col gap-3 text-[13.5px] font-medium text-white/85 md:pl-12">
            <Link href="/#services" className="w-fit hover:text-[#00B9F2] transition-colors">
              Services (Flights, Hotels, Tours, Cabs, Passport)
            </Link>
            <Link href="/#fleet" className="w-fit hover:text-[#00B9F2] transition-colors">
              Our Fleet (11 Vehicles)
            </Link>
            <Link href="/#features" className="w-fit hover:text-[#00B9F2] transition-colors">
              Why Choose Us
            </Link>
            <div className="pt-2 space-y-2 border-t border-white/10">
              <a
                href={`tel:+91${BUSINESS_INFO.flightTourPhone}`}
                className="flex items-center gap-2 text-white/85 hover:text-[#00B9F2] transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#00B9F2]" />
                <span>Flight &amp; Tour: {BUSINESS_INFO.flightTourPhone}</span>
              </a>
              <a
                href={`tel:+91${BUSINESS_INFO.cabPhone}`}
                className="flex items-center gap-2 text-white/85 hover:text-[#F5A000] transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#F5A000]" />
                <span>Cab Booking: {BUSINESS_INFO.cabPhone}</span>
              </a>
            </div>
          </div>

          {/* Column 3: Quick WhatsApp Enquiry Box */}
          <div className="footer-col-reveal md:col-span-4 flex flex-col items-start md:items-end">
            <div className="w-full max-w-[300px]">
              <p className="text-[13px] font-semibold text-white mb-3">
                Quick WhatsApp Enquiry
              </p>
              <form onSubmit={handleQuickWhatsApp} className="relative">
                <input
                  type="text"
                  value={enquiryText}
                  onChange={(e) => {
                    setEnquiryText(e.target.value);
                    if (sent) setSent(false);
                  }}
                  placeholder="Type your travel enquiry..."
                  aria-label="Quick WhatsApp enquiry"
                  className="w-full rounded-[10px] bg-white/8 border border-white/15 py-3 pl-4 pr-11 text-[13px] text-white placeholder:text-white/45 outline-none transition-all focus:border-[#00B9F2] focus:ring-1 focus:ring-[#00B9F2]/40"
                />
                <button
                  type="submit"
                  aria-label="Send on WhatsApp"
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-md bg-[#F5A000] text-[#101722] transition-opacity hover:opacity-90"
                >
                  {sent ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </form>
              {sent && (
                <p className="mt-1.5 text-[11px] font-medium text-[#00B9F2]">
                  Opening WhatsApp chat with BIG TRAVEL BAZAR.
                </p>
              )}

              <p className="mt-6 text-[11.5px] text-white/45">
                © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
