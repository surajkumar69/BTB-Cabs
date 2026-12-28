"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS_INFO, RENTAL_CARS } from "@/data/cars";
import { MakeMark } from "./BrandLogo";

gsap.registerPlugin(ScrollTrigger);

const HeroScene3D = dynamic(
  () => import("./HeroScene3D").then((m) => m.HeroScene3D),
  { ssr: false }
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragYawRef = useRef(0);
  const scrollProgressRef = useRef(0);
  const dragStateRef = useRef<{ active: boolean; startX: number; baseYaw: number }>({
    active: false,
    startX: 0,
    baseYaw: 0,
  });

  const [activeIndex, setActiveIndex] = useState(0); // Default: Innova Hycross
  const [dragging, setDragging] = useState(false);

  const activeCar = RENTAL_CARS[activeIndex];
  const isHeroCutout = Boolean(activeCar.heroImage);
  const displayImage = activeCar.heroImage ?? activeCar.image;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.from(".hero-line", {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.085,
      })
        .from(
          ".hero-sub",
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.5"
        )
        .from(
          ".hero-logo-item",
          {
            y: 20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.04,
            ease: "power3.out",
          },
          "-=0.45"
        );

      if (sectionRef.current && textColRef.current) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        });

        gsap.to(textColRef.current, {
          y: -90,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };

    if (dragStateRef.current.active) {
      const dx = (e.clientX - dragStateRef.current.startX) / rect.width;
      dragYawRef.current = Math.max(
        -0.42,
        Math.min(0.42, dragStateRef.current.baseYaw + dx * 0.95)
      );
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      baseYaw: dragYawRef.current,
    };
    setDragging(true);
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setDragging(false);
  };

  const handlePointerLeave = () => {
    dragStateRef.current.active = false;
    setDragging(false);
    pointerRef.current = { x: 0, y: 0 };
    dragYawRef.current = 0;
  };

  const handleNext = () => {
    dragYawRef.current = 0;
    setActiveIndex((prev) => (prev + 1) % RENTAL_CARS.length);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[min(100svh,820px)] w-full overflow-hidden bg-[#FFFFFF] pt-[80px] flex flex-col justify-between"
    >
      {/* FULL-WIDTH REAL THREE.JS / R3F 3D WEBGL SHOWROOM (vehicle + orbital rings + GPS marker) */}
      <div
        onPointerDown={handlePointerDown}
        className={`absolute inset-0 z-0 select-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <HeroScene3D
          carKey={activeCar.id}
          imageUrl={displayImage}
          isCutout={isHeroCutout}
          pointer={pointerRef}
          dragYaw={dragYawRef}
          scrollProgress={scrollProgressRef}
        />
      </div>

      {/* Main Content Layer */}
      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col md:flex-row md:items-center px-6 md:px-10 pt-8 md:pt-2 pb-2">
        {/* Left Column: Exact Pure Reference Typography */}
        <div
          ref={textColRef}
          className="relative z-20 w-full md:w-[46%] max-w-[540px] will-change-transform"
        >
          <h1 className="text-[clamp(2.45rem,4.5vw,4.05rem)] font-bold leading-[1.03] tracking-[-0.04em] text-[#101722]">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block will-change-transform">Explore The World</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block will-change-transform">
                With <span className="text-[#087FE5]">BIG</span>
              </span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block will-change-transform text-[#087FE5]">
                TRAVEL <span className="text-[#F5A000]">BAZAR</span>
              </span>
            </span>
          </h1>

          <p className="hero-sub mt-5 max-w-[400px] text-[15.5px] leading-[1.6] text-[#526071] will-change-transform">
            Trusted Patna travel agency for Flight Booking, Hotel Booking, Tour
            Packages, Passport Assistance &amp; reliable Cab Booking.
          </p>

          <div className="hero-sub pointer-events-auto mt-5 flex flex-wrap items-center gap-2.5 text-[12.5px] font-semibold">
            <a
              href={`tel:+91${BUSINESS_INFO.flightTourPhone}`}
              className="group inline-flex items-center gap-1.5 rounded-full bg-[#F4F7FA] px-3.5 py-1.5 text-[#101722] ring-1 ring-[#E2E8F0] transition-colors hover:bg-[#087FE5] hover:text-white hover:ring-[#087FE5]"
            >
              <Phone className="h-3.5 w-3.5 text-[#087FE5] group-hover:text-white" />
              <span>Flight &amp; Tour: {BUSINESS_INFO.flightTourPhone}</span>
            </a>
            <a
              href={`tel:+91${BUSINESS_INFO.cabPhone}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F5A000]/15 px-3.5 py-1.5 text-[#101722] ring-1 ring-[#F5A000]/40 transition-colors hover:bg-[#F5A000]"
            >
              <Phone className="h-3.5 w-3.5 text-[#101722]" />
              <span>Cabs: {BUSINESS_INFO.cabPhone}</span>
            </a>
          </div>
        </div>

        {/* Invisible clickable hit-area directly over the 3D hero car */}
        <Link
          href={`/cars/${activeCar.slug}`}
          aria-label={`View ${activeCar.name} details`}
          className="pointer-events-auto relative z-10 hidden md:block md:w-[54%] md:h-[420px] cursor-pointer"
        />
      </div>

      {/* Bottom Horizontal Brand Logo Carousel */}
      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 md:px-10 pb-8 pt-2">
        <div className="flex items-center justify-between gap-2 overflow-x-auto px-2 py-4 no-scrollbar">
          <div className="flex items-center gap-3 sm:gap-5 md:gap-7 flex-1 justify-between min-w-max pr-4">
            {RENTAL_CARS.slice(0, 8).map((car, idx) => {
              const isActive = activeIndex === idx;
              return (
                <motion.button
                  key={car.id}
                  type="button"
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    dragYawRef.current = 0;
                    setActiveIndex(idx);
                  }}
                  title={car.name}
                  aria-label={`Select ${car.name}`}
                  className={`hero-logo-item group relative flex h-[60px] w-[60px] shrink-0 cursor-pointer items-center justify-center rounded-[14px] transition-shadow duration-300 ${
                    isActive
                      ? "bg-white shadow-[0_16px_38px_rgba(8,127,229,0.16)] ring-2 ring-[#087FE5]/40"
                      : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <MakeMark brand={car.brand} active={isActive} />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#101722] px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:-translate-y-0.5 shadow-md">
                    {car.shortName}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <motion.button
            type="button"
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleNext}
            aria-label="Next hero vehicle"
            className="hero-logo-item flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#101722] transition-colors hover:bg-[#F4F7FA] hover:text-[#087FE5]"
          >
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
