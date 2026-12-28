"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CarFront, FileCheck2, Headphones, Plane } from "lucide-react";
import { BUSINESS_INFO } from "@/data/cars";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    title: "Flight, hotel & tour desk",
    detail: `Call / WA ${BUSINESS_INFO.flightTourPhone}`,
    icon: Plane,
    bg: "bg-[#087FE5]/12",
    iconColor: "text-[#087FE5]",
    startY: 55,
  },
  {
    title: "24/7 cab booking in Patna",
    detail: `Call / WA ${BUSINESS_INFO.cabPhone}`,
    icon: CarFront,
    bg: "bg-[#F5A000]/16",
    iconColor: "text-[#101722]",
    startY: 135,
  },
  {
    title: "Verified 11-vehicle fleet",
    detail: "Sedans, SUVs, MPVs & Traveller",
    icon: Headphones,
    bg: "bg-[#00B9F2]/14",
    iconColor: "text-[#087FE5]",
    startY: 215,
  },
  {
    title: "Passport assistance",
    detail: "Near NIFT, Patna – 800001",
    icon: FileCheck2,
    bg: "bg-[#101722]/10",
    iconColor: "text-[#101722]",
    startY: 295,
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      const cardEls = sectionRef.current?.querySelectorAll(".feature-wave-card");
      cardEls?.forEach((el, idx) => {
        const startOffset = FEATURES[idx]?.startY ?? 100;
        gsap.fromTo(
          el,
          { y: startOffset, opacity: 0.15, rotateX: 8 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "center 52%",
              scrub: 0.65,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative bg-[#FFFFFF] py-20 md:py-26"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div ref={headerRef} className="max-w-[520px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
            TAKING CARE OF EVERY JOURNEY
          </p>
          <h2 className="mt-3 text-[clamp(2.45rem,4.2vw,3.55rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#101722]">
            Why Choose Us
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#526071]">
            Reliable travel planning and comfortable cabs from our Patna office —
            clear communication, honest guidance, and direct WhatsApp support.
          </p>
        </div>

        <div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          style={{ perspective: 1200 }}
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="feature-wave-card group flex min-h-[248px] flex-col justify-between rounded-[24px] border border-[#E2E8F0] bg-white p-7 transition-shadow duration-300 hover:border-[#087FE5]/40 hover:shadow-[0_24px_52px_-24px_rgba(8,127,229,0.2)] will-change-transform"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${feature.bg} ${feature.iconColor} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-[19px] w-[19px]" strokeWidth={1.9} />
                </div>

                <div className="mt-14">
                  <h3 className="text-[18.5px] font-bold leading-[1.3] tracking-[-0.02em] text-[#101722]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] font-medium text-[#526071] tabular-nums">
                    {feature.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
