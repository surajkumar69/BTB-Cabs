"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import {
  BUSINESS_INFO,
  FLEET_CATEGORIES,
  getCarWhatsAppUrl,
  RENTAL_CARS,
  type CarCategory,
  type RentalCar,
} from "@/data/cars";

gsap.registerPlugin(ScrollTrigger);

function Interactive3DCard({
  car,
  large = false,
  onBookCar,
}: {
  car: RentalCar;
  large?: boolean;
  onBookCar?: (car: RentalCar) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 11,
      ry: (px - 0.5) * 13,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  return (
    <div className="fleet-card-reveal will-change-transform" style={{ perspective: 1100 }}>
      <div className="group block">
        <Link
          href={`/cars/${car.slug}`}
          onMouseMove={handleMove}
          onMouseLeave={() =>
            setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })
          }
          className="block"
        >
          {/* Bright studio photograph with exact 3D glare tilt on hover */}
          <div
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${
                tilt.hovered ? 12 : 0
              }px)`,
              transformStyle: "preserve-3d",
            }}
            className={`relative w-full overflow-hidden rounded-[18px] bg-[#F4F7FA] ring-1 ring-[#E2E8F0]/70 transition-all duration-300 ease-out group-hover:shadow-[0_30px_60px_-20px_rgba(8,127,229,0.22)] ${
              large ? "aspect-[16/10]" : "aspect-[16/11]"
            }`}
          >
            <img
              src={car.image}
              alt={car.name}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
              loading="lazy"
            />

            {/* Interactive 3D showroom glare sheen following pointer */}
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: tilt.hovered ? 0.55 : 0,
                background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.55), transparent 72%)`,
              }}
            />

            {/* Hover-only crisp pill */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-3 opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#101722]/92 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                <span>View Details</span>
                <ArrowRight className="h-3 w-3 text-[#F5A000]" />
              </span>
            </div>
          </div>
        </Link>

        {/* Clean minimal metadata strictly below photo */}
        <div className="mt-2.5 flex items-center justify-between gap-2 px-0.5">
          <Link
            href={`/cars/${car.slug}`}
            className={`font-bold tracking-[-0.018em] text-[#101722] truncate hover:text-[#087FE5] transition-colors ${
              large ? "text-[15.5px]" : "text-[14px]"
            }`}
          >
            {car.name}
          </Link>
          {onBookCar ? (
            <button
              type="button"
              onClick={() => onBookCar(car)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#F5A000] px-2.5 py-1 text-[10.5px] font-bold text-[#101722] transition-colors hover:bg-[#087FE5] hover:text-white"
              aria-label={`Book ${car.name}`}
            >
              <MessageCircle className="h-3 w-3" />
              <span>Book</span>
            </button>
          ) : (
            <a
              href={getCarWhatsAppUrl(car)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F5A000] px-2.5 py-1 text-[10.5px] font-bold text-[#101722] transition-colors hover:bg-[#087FE5] hover:text-white"
              aria-label={`Book ${car.name} on WhatsApp`}
            >
              <MessageCircle className="h-3 w-3" />
              <span>Book</span>
            </a>
          )}
        </div>

        <p className="mt-0.5 px-0.5 text-[11.5px] text-[#526071] truncate">
          {car.seatingLabel} · {car.category} · {car.transmission.split(" / ")[0]}
        </p>
      </div>
    </div>
  );
}

export function FleetSection({
  onBookCar,
}: {
  onBookCar?: (car: RentalCar) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<CarCategory>("All");
  const [showCompare, setShowCompare] = useState(false);

  const filteredCars = useMemo(() => {
    if (selectedCategory === "All") return RENTAL_CARS;
    return RENTAL_CARS.filter((car) => car.categories.includes(selectedCategory));
  }, [selectedCategory]);

  const row1 = filteredCars.slice(0, 3);
  const row2 = filteredCars.slice(3, 7);
  const row3 = filteredCars.slice(7);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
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

      const cards = sectionRef.current?.querySelectorAll(".fleet-card-reveal");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 72, opacity: 0, rotateX: 12, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            scale: 1,
            duration: 0.78,
            stagger: { each: 0.06, from: "start" },
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [selectedCategory]);

  return (
    <section
      id="fleet"
      ref={sectionRef}
      className="relative bg-[#F4F7FA]/55 py-20 md:py-26"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        {/* Centered Header Block */}
        <div ref={headerRef} className="mx-auto max-w-[640px] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
            CAB &amp; VEHICLE BOOKING · {BUSINESS_INFO.cabPhone}
          </p>
          <h2 className="mt-3 text-[clamp(2.45rem,4.4vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.04em] text-[#101722]">
            Our Premium Fleet
          </h2>
          <p className="mt-4 text-[15px] leading-[1.6] text-[#526071]">
            Choose from clean, well-maintained sedans, SUVs, MPVs, and group coaches
            in Patna. Book instantly via WhatsApp on{" "}
            <a
              href={`https://wa.me/${BUSINESS_INFO.cabWhatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#087FE5] hover:underline"
            >
              {BUSINESS_INFO.cabPhone}
            </a>
            .
          </p>
        </div>

        {/* Animated Category Tabs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
          {FLEET_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative cursor-pointer rounded-[10px] px-5 py-2 text-[12.5px] font-semibold transition-colors ${
                  active
                    ? "text-white"
                    : "bg-white text-[#101722]/80 ring-1 ring-[#E2E8F0] hover:text-[#087FE5]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="fleetCategoryPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-[10px] bg-[#087FE5]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Staggered 3 + 4 + 4 Pure-Photo Grid (all 11 vehicles immediately visible) */}
        <div className="mt-11">
          <AnimatePresence mode="wait">
            <motion.div
              key={`cat-${selectedCategory}`}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            >
              {selectedCategory === "All" ? (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    {row1.map((car) => (
                      <Interactive3DCard key={car.id} car={car} large onBookCar={onBookCar} />
                    ))}
                  </div>

                  <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {row2.map((car) => (
                      <Interactive3DCard key={car.id} car={car} onBookCar={onBookCar} />
                    ))}
                  </div>

                  <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {row3.map((car) => (
                      <Interactive3DCard key={car.id} car={car} onBookCar={onBookCar} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredCars.map((car) => (
                    <Interactive3DCard key={car.id} car={car} large onBookCar={onBookCar} />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Compare All Pill CTA */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowCompare((prev) => !prev)}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#087FE5]/30 bg-white px-7 py-2.5 text-[13px] font-semibold text-[#101722] transition-all hover:border-[#087FE5] hover:bg-[#087FE5] hover:text-white"
          >
            <span>
              {showCompare
                ? "Hide Comparison"
                : `Compare All (${RENTAL_CARS.length} vehicles)`}
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <AnimatePresence>
          {showCompare && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-8 overflow-x-auto rounded-3xl border border-[#E2E8F0] bg-white shadow-[0_12px_40px_-20px_rgba(16,23,34,0.12)]">
                <table className="w-full min-w-[680px] text-left text-[13.5px]">
                  <thead className="border-b border-[#E2E8F0] bg-[#101722] text-[11px] uppercase tracking-[0.12em] text-white/80">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Vehicle</th>
                      <th className="px-5 py-4 font-semibold">Category</th>
                      <th className="px-5 py-4 font-semibold">Seating</th>
                      <th className="px-5 py-4 font-semibold">Fuel</th>
                      <th className="px-5 py-4 font-semibold">AC</th>
                      <th className="px-5 py-4 font-semibold text-right">
                        Booking
                      </th>
                      <th className="px-6 py-4" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]/70">
                    {RENTAL_CARS.map((car) => (
                      <tr
                        key={car.id}
                        className="transition-colors hover:bg-[#F4F7FA]"
                      >
                        <td className="px-6 py-3.5 font-bold text-[#101722]">
                          {car.name}
                        </td>
                        <td className="px-5 py-3.5 text-[#526071]">
                          {car.category}
                        </td>
                        <td className="px-5 py-3.5 text-[#526071]">
                          {car.seatingLabel}
                        </td>
                        <td className="px-5 py-3.5 text-[#526071]">
                          {car.fuelType}
                        </td>
                        <td className="px-5 py-3.5 text-[#526071]">
                          {car.airConditioning}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          {onBookCar ? (
                            <button
                              type="button"
                              onClick={() => onBookCar(car)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F5A000] px-3 py-1 text-[11.5px] font-bold text-[#101722] hover:bg-[#e09200]"
                            >
                              Book
                            </button>
                          ) : (
                            <a
                              href={getCarWhatsAppUrl(car)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-[#F5A000] px-3 py-1 text-[11.5px] font-bold text-[#101722] hover:bg-[#e09200]"
                            >
                              WhatsApp
                            </a>
                          )}
                        </td>
                        <td className="px-6 py-3.5 text-right">
                          <Link
                            href={`/cars/${car.slug}`}
                            className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#087FE5] hover:underline"
                          >
                            Details
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
