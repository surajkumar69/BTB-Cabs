"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  Check,
  Fuel,
  MessageCircle,
  Settings2,
  ShieldCheck,
  Snowflake,
  Users,
} from "lucide-react";
import {
  getCarWhatsAppUrl,
  type RentalCar,
} from "@/data/cars";
import { BUSINESS_INFO } from "@/data/site";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BrandLogo } from "./BrandLogo";
import { ServiceEnquiryForm } from "./ServiceEnquiryForm";

interface CarDetailClientProps {
  car: RentalCar;
  relatedCars: RentalCar[];
}

export function CarDetailClient({ car, relatedCars }: CarDetailClientProps) {
  const [activeView, setActiveView] = useState<"studio" | "profile">("studio");
  const hasProfileView = Boolean(car.heroImage);

  const specs = [
    { label: "Seating Capacity", value: car.seatingLabel, icon: Users },
    { label: "Fuel Type", value: car.fuelType, icon: Fuel },
    { label: "Transmission", value: car.transmission, icon: Settings2 },
    { label: "Air Conditioning", value: car.airConditioning, icon: Snowflake },
    { label: "Luggage Capacity", value: car.luggageCapacity, icon: Briefcase },
    { label: "Cab Booking Desk", value: BUSINESS_INFO.cabPhone, icon: MessageCircle },
  ];

  const whatsappUrl = getCarWhatsAppUrl(car);

  return (
    <div className="min-h-screen bg-[#F4F7FA]">
      <Navbar />

      <main className="pt-[120px] pb-20">
        <div className="mx-auto max-w-[1280px] px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/cabs"
              className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#526071] hover:text-[#087FE5]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to BTB Cabs Fleet</span>
            </Link>
            <BrandLogo variant="cabs" height={84} framed />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Stage */}
            <div className="lg:col-span-7">
              <div
                className={`relative overflow-hidden rounded-[26px] border border-[#E2E8F0] shadow-[0_24px_56px_-26px_rgba(16,23,34,0.2)] ${
                  activeView === "profile" ? "bg-white p-8" : "bg-[#F4F7FA]"
                }`}
              >
                <img
                  src={
                    activeView === "profile" && car.heroImage
                      ? car.heroImage
                      : car.image
                  }
                  alt={car.name}
                  className={`w-full aspect-[16/10] ${
                    activeView === "profile"
                      ? "object-contain"
                      : "object-cover"
                  }`}
                />
                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="rounded-full bg-white/95 px-3.5 py-1.5 text-[11.5px] font-bold text-[#101722] shadow-sm">
                    {car.brand}
                  </span>
                  <span className="rounded-full bg-[#101722]/90 px-3.5 py-1.5 text-[11.5px] font-semibold text-white">
                    {car.category}
                  </span>
                </div>
              </div>

              {hasProfileView && car.heroImage && (
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveView("studio")}
                    className={`cursor-pointer overflow-hidden rounded-xl border-2 ${
                      activeView === "studio"
                        ? "border-[#087FE5]"
                        : "border-transparent opacity-70"
                    }`}
                  >
                    <img
                      src={car.image}
                      alt={`${car.name} showroom view`}
                      className="h-14 w-24 object-cover"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView("profile")}
                    className={`cursor-pointer overflow-hidden rounded-xl border-2 bg-white p-1 ${
                      activeView === "profile"
                        ? "border-[#087FE5]"
                        : "border-[#E2E8F0] opacity-70"
                    }`}
                  >
                    <img
                      src={car.heroImage}
                      alt={`${car.name} transparent view`}
                      className="h-12 w-24 object-contain"
                    />
                  </button>
                </div>
              )}

              {/* About */}
              <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-6 md:p-7">
                <h2 className="text-[20px] font-bold text-[#101722]">
                  About the {car.name}
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#526071]">
                  {car.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {car.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[#101722]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#087FE5]/12 text-[#087FE5]">
                        <Check className="h-3 w-3" strokeWidth={2.6} />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specs */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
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
            </div>

            {/* Right Booking Card & Inline Enquiry Form */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
                  BTB CABS · {car.category}
                </p>
                <h1 className="mt-1.5 text-[clamp(2rem,3.2vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#101722]">
                  {car.name}
                </h1>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#526071]">
                  {car.tagline}
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5A000] px-6 py-3.5 text-[14px] font-bold text-[#101722] hover:bg-[#ffb21a]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Quick Book on WhatsApp ({BUSINESS_INFO.cabPhone})</span>
                </a>
                <div className="mt-3 flex items-center justify-center gap-2 text-[12px] text-[#526071]">
                  <ShieldCheck className="h-4 w-4 text-[#087FE5]" />
                  <span>Direct BTB Cabs Patna desk · Zero hidden fees</span>
                </div>
              </div>

              <ServiceEnquiryForm
                service="cab-booking"
                defaultVehicleId={car.id}
              />
            </div>
          </div>

          {/* More Vehicles */}
          <section className="mt-18 border-t border-[#E2E8F0] pt-12">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-[26px] font-bold text-[#101722]">
                More BTB Cabs Vehicles
              </h2>
              <Link
                href="/cabs"
                className="text-[13.5px] font-bold text-[#087FE5] hover:underline"
              >
                View all 11 vehicles →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCars.map((item) => (
                <Link
                  key={item.id}
                  href={`/cars/${item.slug}`}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-[0_12px_28px_-18px_rgba(16,23,34,0.18)]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101722]/85 via-[#101722]/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <p className="text-[11px] font-medium text-[#00B9F2]">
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
    </div>
  );
}
