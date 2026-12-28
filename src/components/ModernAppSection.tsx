"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Building2,
  CarFront,
  Compass,
  FileCheck2,
  MapPin,
  MessageCircle,
  Plane,
  ShieldCheck,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  RENTAL_CARS,
  TRAVEL_SERVICES,
  type TravelServiceId,
} from "@/data/cars";

gsap.registerPlugin(ScrollTrigger);

interface ModernAppSectionProps {
  onOpenBooking: (service?: TravelServiceId) => void;
}

const SERVICE_ICONS: Record<TravelServiceId, React.ElementType> = {
  "flight-booking": Plane,
  "hotel-booking": Building2,
  "tour-packages": Compass,
  "cab-booking": CarFront,
  "passport-assistance": FileCheck2,
};

export function ModernAppSection({ onOpenBooking }: ModernAppSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneLeftRef = useRef<HTMLDivElement>(null);
  const phoneRightRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const [mouseTilt, setMouseTilt] = useState({ rx: 0, ry: 0, glare: 30 });

  const hycross = RENTAL_CARS[0];
  const crysta = RENTAL_CARS[1];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current || !phoneLeftRef.current || !phoneRightRef.current)
        return;

      gsap.fromTo(
        phoneLeftRef.current,
        { y: 120, x: -55, rotateZ: 18, rotateY: 22, rotateX: 8, opacity: 0.35 },
        {
          y: -18,
          x: 0,
          rotateZ: 11,
          rotateY: 0,
          rotateX: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "center 48%",
            scrub: 0.85,
          },
        }
      );

      gsap.fromTo(
        phoneRightRef.current,
        { y: 165, x: 58, rotateZ: 4, rotateY: -22, rotateX: -6, opacity: 0.35 },
        {
          y: -26,
          x: 0,
          rotateZ: 11,
          rotateY: 0,
          rotateX: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 88%",
            end: "center 46%",
            scrub: 0.9,
          },
        }
      );

      if (copyRef.current) {
        gsap.from(copyRef.current.children, {
          y: 38,
          opacity: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: copyRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMouseTilt({
      rx: -ny * 8,
      ry: nx * 10,
      glare: ((nx + 1) / 2) * 100,
    });
  };

  const flightWhatsApp = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    "Hello BIG TRAVEL BAZAR, I would like to enquire about Flight Booking, Hotels, or Tour Packages."
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFFFF] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:gap-10 md:px-10">
        {/* Left: Twin 3D Extruded Parallel Phone Mockups (exact approved design) */}
        <div
          onMouseMove={handleMove}
          onMouseLeave={() => setMouseTilt({ rx: 0, ry: 0, glare: 30 })}
          className="relative flex min-h-[520px] md:min-h-[580px] items-center justify-center"
          style={{ perspective: 1500 }}
        >
          {/* Ambient brand-tinted studio depth shadow */}
          <div
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-gradient-to-br from-[#087FE5]/[0.10] via-[#00B9F2]/[0.05] to-transparent blur-3xl"
            aria-hidden="true"
          />

          <div
            className="relative flex items-center justify-center transition-transform duration-300 ease-out"
            style={{
              transform: `rotateX(${mouseTilt.rx}deg) rotateY(${mouseTilt.ry}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Left-Lower Phone: Flight, Hotel, Tour & Passport Desk */}
            <div
              ref={phoneLeftRef}
              style={{
                transformStyle: "preserve-3d",
                boxShadow:
                  "0 34px 76px -22px rgba(16,23,34,0.34), 0 0 0 1px rgba(255,255,255,0.08) inset",
              }}
              className="relative z-10 -mr-12 sm:-mr-14 mt-28 w-[198px] sm:w-[224px] md:w-[238px] overflow-hidden rounded-[38px] border-[6px] border-[#101722] bg-white p-2.5 will-change-transform"
            >
              <div
                className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(125deg, transparent 30%, rgba(255,255,255,0.22) ${mouseTilt.glare}%, transparent 70%)`,
                }}
              />

              <div className="mx-auto mb-2.5 h-3.5 w-16 rounded-full bg-[#101722]" />

              <div className="space-y-2.5 px-1.5 pb-1">
                <div className="flex items-center justify-between text-[#101722]">
                  <span className="inline-flex items-center gap-1 text-[8.5px] font-semibold text-[#087FE5]">
                    <Plane className="h-2.5 w-2.5" /> Flights &amp; Tours
                  </span>
                  <span className="text-[8px] font-medium text-[#7C8999]">Patna</span>
                </div>

                <div className="rounded-2xl bg-[#F4F7FA] p-2">
                  <p className="text-[11px] font-bold text-[#101722]">
                    Tour &amp; Travel Desk
                  </p>
                  <p className="text-[8.5px] text-[#526071]">
                    {BUSINESS_INFO.flightTourPhone}
                  </p>
                  <img
                    src={hycross.image}
                    alt={hycross.name}
                    className="mt-1.5 h-[72px] w-full rounded-xl object-cover"
                  />
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded-xl bg-[#F4F7FA] p-2">
                    <p className="text-[8px] text-[#526071]">Hotels</p>
                    <p className="text-[11px] font-bold text-[#087FE5] mt-1">
                      Worldwide
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F4F7FA] p-2">
                    <p className="text-[8px] text-[#526071]">Passport</p>
                    <p className="text-[11px] font-bold text-[#101722] mt-1">
                      Assisted
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] px-2.5 py-2 text-[8.5px] font-medium text-[#526071]">
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="h-3 w-3 text-[#087FE5]" /> Verified
                  </span>
                  <span className="text-[#101722] font-semibold">Fast Reply</span>
                </div>

                <a
                  href={flightWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center rounded-xl bg-[#F5A000] py-2 text-[10px] font-bold text-[#101722]"
                >
                  WhatsApp Desk
                </a>
              </div>
            </div>

            {/* Right-Upper Phone: Cab Booking & Patna Fleet */}
            <div
              ref={phoneRightRef}
              style={{
                transformStyle: "preserve-3d",
                boxShadow:
                  "0 42px 92px -20px rgba(16,23,34,0.4), 0 0 0 1px rgba(255,255,255,0.1) inset",
              }}
              className="relative z-20 -mt-14 w-[206px] sm:w-[234px] md:w-[248px] overflow-hidden rounded-[38px] border-[6px] border-[#101722] bg-white p-2.5 will-change-transform"
            >
              <div
                className="pointer-events-none absolute inset-0 z-30 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(125deg, transparent 28%, rgba(255,255,255,0.28) ${mouseTilt.glare}%, transparent 68%)`,
                }}
              />

              <div className="mx-auto mb-2.5 h-3.5 w-16 rounded-full bg-[#101722]" />

              <div className="space-y-2.5 px-1.5 pb-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-[#087FE5]">
                    BTB Cabs
                  </span>
                  <span className="text-[8.5px] font-medium text-[#7C8999]">
                    Patna Desk
                  </span>
                </div>

                <div>
                  <p className="text-[11.5px] font-bold text-[#101722]">
                    {crysta.name}
                  </p>
                  <div className="mt-1.5 overflow-hidden rounded-2xl bg-[#F4F7FA]">
                    <img
                      src={crysta.image}
                      alt={crysta.name}
                      className="h-[92px] w-full object-cover"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-2 items-stretch">
                  <div className="col-span-3 relative rounded-2xl bg-[#F4F7FA] p-2 orbital-dot-grid min-h-[82px]">
                    <div className="inline-flex items-center gap-1 rounded-full bg-white px-1.5 py-0.5 shadow-sm">
                      <MapPin className="h-2.5 w-2.5 text-[#087FE5]" />
                      <span className="text-[8px] font-semibold text-[#101722]">
                        Patna
                      </span>
                    </div>
                    <div className="absolute right-3 bottom-3 h-2.5 w-2.5 rounded-full bg-[#F5A000] ring-4 ring-[#F5A000]/25" />
                  </div>

                  <div className="col-span-2 flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-2 text-center">
                    <p className="text-[8px] text-[#526071]">Cab Desk</p>
                    <p className="text-[9.5px] font-extrabold tabular-nums text-[#087FE5] leading-tight">
                      96931
                      <br />
                      36600
                    </p>
                    <p className="text-[7px] text-[#7C8999]">Call / WA</p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#101722] p-3 text-white space-y-1.5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] font-bold text-[#F5A000]">
                      5 Services
                    </span>
                    <span className="text-[8px] text-[#00B9F2]">All-in-one</span>
                  </div>
                  <div className="h-px bg-white/12" />
                  <div className="flex items-baseline justify-between">
                    <span className="text-[13px] font-bold">11 Vehicles</span>
                    <span className="text-[8px] text-white/65">Ready fleet</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Clean Editorial Block with all 5 services wired to WhatsApp */}
        <div ref={copyRef} className="max-w-[500px] md:pl-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
            COMPLETE TRAVEL SOLUTIONS
          </p>

          <h2 className="mt-3 text-[clamp(2.45rem,4.1vw,3.45rem)] font-bold leading-[1.06] tracking-[-0.038em] text-[#101722]">
            Our Services
          </h2>

          <p className="mt-4 text-[15px] leading-[1.65] text-[#526071]">
            From flight tickets and comfortable hotels to tailored tour packages,
            reliable cabs, and passport assistance — BIG TRAVEL BAZAR handles
            every journey from our Patna office with direct WhatsApp support.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {TRAVEL_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              const isCab = service.id === "cab-booking";
              const waUrl = buildWhatsAppUrl(
                service.whatsapp,
                service.whatsappMessage
              );

              return (
                <a
                  key={service.id}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F4F7FA]/75 px-3.5 py-2.5 transition-all hover:border-[#087FE5] hover:bg-white hover:shadow-[0_10px_24px_-12px_rgba(8,127,229,0.22)]"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                      isCab
                        ? "bg-[#F5A000]/20 text-[#101722]"
                        : "bg-[#087FE5]/12 text-[#087FE5]"
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold text-[#101722] truncate group-hover:text-[#087FE5]">
                      {service.title}
                    </p>
                    <p className="text-[10.5px] text-[#526071] tabular-nums truncate">
                      WA: {service.phone}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking("flight-booking")}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-[#F5A000] px-6 py-3 text-[13px] font-bold text-[#101722] shadow-[0_10px_24px_rgba(245,160,0,0.28)] transition-all hover:bg-[#e09200] hover:-translate-y-0.5"
          >
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.4} />
            <span>Send Enquiry</span>
          </button>
        </div>
      </div>
    </section>
  );
}
