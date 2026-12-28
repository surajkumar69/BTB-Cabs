"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/cars";

gsap.registerPlugin(ScrollTrigger);

interface CTASectionProps {
  onOpenBooking: () => void;
}

export function CTASection({ onOpenBooking }: CTASectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!bannerRef.current) return;
      gsap.fromTo(
        bannerRef.current,
        { scale: 0.93, y: 42, opacity: 0.94 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 95%",
            end: "center 72%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const flightTourWa = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about Flights, Hotels, Tour Packages, or Passport Assistance."
  );

  const cabWa = buildWhatsAppUrl(
    BUSINESS_INFO.cabWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to book a cab in Patna."
  );

  return (
    <section ref={sectionRef} className="relative bg-[#FFFFFF] py-8 md:py-12">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div
          ref={bannerRef}
          onMouseMove={handleMove}
          className="relative overflow-hidden rounded-[26px] bg-[#101722] px-6 py-16 md:px-12 md:py-[78px] text-center shadow-[0_34px_72px_-26px_rgba(16,23,34,0.48)] will-change-transform"
        >
          {/* Pointer-reactive ambient brand-blue sheen */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle 420px at ${spot.x}% ${spot.y}%, rgba(8,127,229,0.22), transparent 65%)`,
            }}
            aria-hidden="true"
          />

          {/* Continuous rotating orbital arcs matching hero */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -right-14 -bottom-24 h-[360px] w-[360px] rounded-full border border-[#00B9F2]/20"
            aria-hidden="true"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 68, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -left-20 -top-24 h-[320px] w-[320px] rounded-full border border-[#F5A000]/20"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute right-[24%] bottom-[22%] h-[9px] w-[9px] rounded-full border border-[#F5A000]/50"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-[36%] top-[34%] h-[6px] w-[6px] rounded-full bg-[#00B9F2]/40"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-[620px]">
            <h2 className="text-[clamp(1.95rem,3.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.032em] text-white">
              Plan Your Journey With{" "}
              <span className="text-[#00B9F2]">BIG TRAVEL</span>{" "}
              <span className="text-[#F5A000]">BAZAR</span>
            </h2>
            <p className="mt-3.5 text-[14.5px] leading-[1.6] text-white/75">
              {BUSINESS_INFO.address}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenBooking}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-[#F5A000] px-6 py-3 text-[12.5px] font-bold text-[#101722] shadow-[0_12px_28px_rgba(245,160,0,0.3)]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.4} />
                <span>Send Enquiry</span>
              </motion.button>

              <a
                href={flightTourWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#00B9F2]/40 bg-white/5 px-5 py-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#087FE5] hover:border-[#087FE5]"
              >
                Flight &amp; Tour: {BUSINESS_INFO.flightTourPhone}
              </a>

              <a
                href={cabWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[10px] border border-[#F5A000]/45 bg-white/5 px-5 py-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#F5A000] hover:text-[#101722]"
              >
                Cab: {BUSINESS_INFO.cabPhone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
