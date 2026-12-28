"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Fuel,
  MessageCircle,
  Phone,
  Settings2,
  ShieldCheck,
  Snowflake,
  Users,
} from "lucide-react";
import {
  BUSINESS_INFO,
  getCarWhatsAppUrl,
  type RentalCar,
} from "@/data/cars";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BookingModal } from "./BookingModal";

interface CarDetailClientProps {
  car: RentalCar;
  relatedCars: RentalCar[];
}

export function CarDetailClient({ car, relatedCars }: CarDetailClientProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [activeView, setActiveView] = useState<"studio" | "profile">("studio");

  const hasProfileView = Boolean(car.heroImage);

  const specs = [
    { label: "Seating Capacity", value: car.seatingLabel, icon: Users },
    { label: "Fuel Type", value: car.fuelType, icon: Fuel },
    { label: "Transmission", value: car.transmission, icon: Settings2 },
    { label: "Air Conditioning", value: car.airConditioning, icon: Snowflake },
    { label: "Luggage Capacity", value: car.luggageCapacity, icon: Briefcase },
    { label: "Cab Booking Desk", value: BUSINESS_INFO.cabPhone, icon: Phone },
  ];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 6 });
  };

  const whatsappUrl = getCarWhatsAppUrl(car);

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <Navbar minimalBack />

      <main className="pt-[100px] pb-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          {/* Breadcrumb */}
          <Link
            href="/#fleet"
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#526071] transition-colors hover:text-[#087FE5]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Our Fleet</span>
          </Link>

          {/* Main 2-column Vehicle Showcase */}
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Large 3D-tilting Vehicle Stage */}
            <div className="lg:col-span-7">
              <div style={{ perspective: 1200 }}>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  onMouseMove={handleMove}
                  onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transformStyle: "preserve-3d",
                  }}
                  className={`relative overflow-hidden rounded-[28px] border border-[#E2E8F0] shadow-[0_26px_64px_-24px_rgba(16,23,34,0.16)] transition-transform duration-300 ease-out ${
                    activeView === "profile" ? "bg-white p-8" : "bg-[#F4F7FA]"
                  }`}
                >
                  <img
                    src={activeView === "profile" && car.heroImage ? car.heroImage : car.image}
                    alt={car.name}
                    className={`w-full aspect-[16/10] ${
                      activeView === "profile"
                        ? "object-contain mix-blend-multiply scale-110"
                        : "object-cover"
                    }`}
                  />
                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 text-[11.5px] font-bold text-[#101722] shadow-sm">
                      {car.brand}
                    </span>
                    <span className="rounded-full bg-[#101722]/90 backdrop-blur-md px-3.5 py-1.5 text-[11.5px] font-semibold text-white">
                      {car.category}
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* View Selector Thumbnails */}
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveView("studio")}
                  className={`cursor-pointer overflow-hidden rounded-2xl border-2 transition-all ${
                    activeView === "studio"
                      ? "border-[#087FE5] shadow-md"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={car.image}
                    alt={`${car.name} studio angle`}
                    className="h-16 w-28 object-cover"
                  />
                </button>

                {hasProfileView && car.heroImage && (
                  <button
                    type="button"
                    onClick={() => setActiveView("profile")}
                    className={`cursor-pointer overflow-hidden rounded-2xl border-2 bg-white p-1 transition-all ${
                      activeView === "profile"
                        ? "border-[#087FE5] shadow-md"
                        : "border-[#E2E8F0] opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={car.heroImage}
                      alt={`${car.name} side profile`}
                      className="h-14 w-28 object-contain mix-blend-multiply"
                    />
                  </button>
                )}
              </div>

              {/* Vehicle Description & Highlights */}
              <div className="mt-10 rounded-[26px] border border-[#E2E8F0] bg-white p-7">
                <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#101722]">
                  About the {car.name}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#526071]">
                  {car.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {car.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#101722]/90"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#087FE5]/12 text-[#087FE5]">
                        <Check className="h-3 w-3" strokeWidth={2.6} />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Booking Card & Specifications Grid */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-5 space-y-6 lg:sticky lg:top-[100px]"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#087FE5]">
                  {car.brand} · {car.category}
                </p>
                <h1 className="mt-2 text-[clamp(2rem,3.4vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.036em] text-[#101722]">
                  {car.name}
                </h1>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#526071]">
                  {car.tagline}
                </p>
              </div>

              {/* Booking & WhatsApp CTA Card */}
              <div className="rounded-[26px] border border-[#E2E8F0] bg-[#F4F7FA] p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[12px] font-medium text-[#526071]">
                      Tariff &amp; Availability
                    </p>
                    <p className="mt-0.5 text-[28px] font-bold leading-none tracking-[-0.03em] text-[#101722]">
                      On Enquiry
                    </p>
                  </div>
                  <span className="rounded-full bg-[#087FE5]/12 px-3 py-1 text-[11px] font-bold text-[#087FE5]">
                    Patna Fleet
                  </span>
                </div>

                <p className="mt-3 text-[12.5px] text-[#526071]">
                  Contact our Cab Booking desk on{" "}
                  <strong className="text-[#101722] tabular-nums">
                    +91 {BUSINESS_INFO.cabPhone}
                  </strong>{" "}
                  for local Patna rides, airport pickups, weddings, and outstation tariffs.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5A000] px-6 py-4 text-[14.5px] font-bold text-[#101722] shadow-[0_14px_32px_rgba(245,160,0,0.28)] transition-all hover:bg-[#e09200] hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setBookingOpen(true)}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#101722] px-6 py-3.5 text-[14px] font-semibold text-white transition-all hover:bg-[#087FE5]"
                  >
                    <span>Send Enquiry Form</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-center gap-2 text-[12px] text-[#526071]">
                  <ShieldCheck className="h-4 w-4 text-[#087FE5]" />
                  <span>Clean vehicle · Experienced driver · Direct WhatsApp booking</span>
                </div>
              </div>

              {/* Specifications Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="rounded-2xl border border-[#E2E8F0] bg-white p-4"
                    >
                      <div className="flex items-center gap-2 text-[#087FE5]">
                        <Icon className="h-4 w-4" strokeWidth={1.9} />
                        <span className="text-[11.5px] font-medium text-[#526071]">
                          {spec.label}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[14px] font-bold text-[#101722] tabular-nums">
                        {spec.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Similar Vehicles Strip */}
          <section className="mt-20 border-t border-[#E2E8F0] pt-14">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#087FE5]">
                  EXPLORE MORE
                </p>
                <h2 className="mt-2 text-[28px] font-bold tracking-[-0.03em] text-[#101722]">
                  More Fleet Options
                </h2>
              </div>
              <Link
                href="/#fleet"
                className="text-[13.5px] font-bold text-[#087FE5] hover:underline"
              >
                View all 11 vehicles →
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCars.map((item) => (
                <Link
                  key={item.id}
                  href={`/cars/${item.slug}`}
                  className="group relative overflow-hidden rounded-[22px] bg-[#F4F7FA] shadow-[0_14px_30px_-18px_rgba(16,23,34,0.16)]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101722]/85 via-[#101722]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <p className="text-[10.5px] uppercase tracking-[0.1em] text-[#00B9F2]">
                        {item.seatingLabel}
                      </p>
                      <p className="text-[18px] font-bold">{item.name}</p>
                    </div>
                    <span className="rounded-full bg-[#F5A000] px-3 py-1 text-[11px] font-bold text-[#101722]">
                      View
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialCar={car}
        initialService="cab-booking"
      />
    </div>
  );
}
