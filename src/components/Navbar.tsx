"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS_INFO } from "@/data/cars";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onOpenBooking?: () => void;
  minimalBack?: boolean;
}

const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Fleet", href: "/#fleet" },
  { label: "Why Us", href: "/#features" },
  { label: "Contact", href: "/#footer" },
];

export function Navbar({ onOpenBooking, minimalBack = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/92 backdrop-blur-xl border-b border-[#E2E8F0]/90 shadow-[0_1px_18px_rgba(16,23,34,0.06)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between px-6 md:px-10">
          {/* Left: Brand mark */}
          <Link
            href="/"
            className="flex items-center gap-3 text-[16px] sm:text-[17px] font-extrabold tracking-[-0.025em] text-[#101722] transition-opacity hover:opacity-85"
          >
            <BrandLogo height={30} />
            <span className="hidden sm:inline leading-none">
              <span className="text-[#087FE5]">BIG TRAVEL</span>{" "}
              <span className="text-[#F5A000]">BAZAR</span>
            </span>
          </Link>

          {/* Right: Links + Primary Action */}
          <div className="hidden md:flex items-center gap-9">
            <nav className="flex items-center gap-8" aria-label="Primary">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-[13.5px] font-semibold text-[#101722]/80 transition-colors hover:text-[#087FE5] relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#087FE5] after:transition-all hover:after:w-full"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {minimalBack ? (
              <Link
                href="/#fleet"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-5 py-2.5 text-[13px] font-bold text-[#101722] shadow-[0_8px_20px_rgba(245,160,0,0.28)] transition-all hover:bg-[#e09200] hover:-translate-y-0.5"
              >
                Explore Fleet
              </Link>
            ) : (
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F5A000] px-5 py-2.5 text-[13px] font-bold text-[#101722] shadow-[0_8px_20px_rgba(245,160,0,0.28)] transition-all hover:bg-[#e09200] hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.4} />
                <span>Book Now</span>
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/95 text-[#101722]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-[76px] z-40 border-b border-[#E2E8F0] bg-white/98 backdrop-blur-xl px-6 py-6 shadow-xl md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[16px] font-semibold text-[#101722] hover:text-[#087FE5] py-1.5"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-[#E2E8F0] flex flex-col gap-2 text-[13px] text-[#526071]">
                <span>Flight &amp; Tour: {BUSINESS_INFO.flightTourPhone}</span>
                <span>Cab Booking: {BUSINESS_INFO.cabPhone}</span>
              </div>
              {onOpenBooking ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBooking();
                  }}
                  className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5A000] px-5 py-3.5 text-[14px] font-bold text-[#101722]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Book Now</span>
                </button>
              ) : (
                <Link
                  href="/#fleet"
                  onClick={() => setMobileOpen(false)}
                  className="mt-1 inline-flex items-center justify-center rounded-xl bg-[#F5A000] px-5 py-3.5 text-[14px] font-bold text-[#101722]"
                >
                  Explore Fleet
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
