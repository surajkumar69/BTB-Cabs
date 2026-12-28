"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  MAIN_NAV_LINKS,
} from "@/data/site";
import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCabsRoute =
    pathname.startsWith("/cabs") || pathname.startsWith("/cars");

  const headerWaUrl = buildWhatsAppUrl(
    isCabsRoute ? BUSINESS_INFO.cabWhatsapp : BUSINESS_INFO.flightTourWhatsapp,
    isCabsRoute
      ? "Hello BTB Cabs (BIG TRAVEL BAZAR), I would like to enquire about Cab Booking."
      : "Hello BIG TRAVEL BAZAR, I would like to enquire about Flights, Hotels, Tour Packages, or Passport Assistance."
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#101722]/96 backdrop-blur-xl shadow-[0_6px_24px_rgba(16,23,34,0.28)]">
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-4 px-5 md:px-10">
          {/* Original uploaded logo (main or BTB Cabs on cab routes) */}
          <Link
            href={isCabsRoute ? "/cabs" : "/"}
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
            aria-label={isCabsRoute ? "BTB Cabs Home" : "BIG TRAVEL BAZAR Home"}
          >
            <BrandLogo
              variant={isCabsRoute ? "cabs" : "main"}
              height={46}
              className="rounded-md"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Primary navigation"
          >
            {MAIN_NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href) ||
                    (item.href === "/cabs" && pathname.startsWith("/cars"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1.5 text-[13.5px] font-semibold transition-colors ${
                    active
                      ? "text-[#F5A000]"
                      : "text-white/85 hover:text-[#00B9F2]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#F5A000]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Primary Highlighted WhatsApp Action (No Call Now buttons) */}
          <div className="hidden lg:flex items-center">
            <a
              href={headerWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-5 py-2.5 text-[13px] font-bold text-[#101722] shadow-[0_8px_20px_rgba(245,160,0,0.3)] transition-all hover:bg-[#ffb21a] hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.3} />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex lg:hidden h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-0 top-[76px] z-40 border-b border-white/10 bg-[#101722] px-6 py-6 shadow-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {MAIN_NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href) ||
                      (item.href === "/cabs" && pathname.startsWith("/cars"));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-[15.5px] font-semibold transition-colors ${
                      active
                        ? "bg-white/10 text-[#F5A000]"
                        : "text-white/90 hover:bg-white/5 hover:text-[#00B9F2]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={headerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5A000] px-5 py-3.5 text-[14px] font-bold text-[#101722]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
