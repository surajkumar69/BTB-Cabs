"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Snowflake, Users } from "lucide-react";
import {
  FLEET_CATEGORIES,
  getCarWhatsAppUrl,
  RENTAL_CARS,
  type CarCategory,
  type RentalCar,
} from "@/data/cars";
import { BrandLogo } from "./BrandLogo";

interface FleetGridProps {
  onSelectCarForEnquiry?: (car: RentalCar) => void;
  showHeader?: boolean;
}

export function FleetGrid({
  onSelectCarForEnquiry,
  showHeader = true,
}: FleetGridProps) {
  const [category, setCategory] = useState<CarCategory>("All");

  const filtered = useMemo(() => {
    if (category === "All") return RENTAL_CARS;
    return RENTAL_CARS.filter((c) => c.categories.includes(category));
  }, [category]);

  return (
    <div>
      {showHeader && (
        <div className="mb-10 flex flex-col items-center gap-5 text-center">
          <BrandLogo variant="cabs" height={116} framed />
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
              BTB CABS · PATNA FLEET
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] text-[#101722]">
              Premium Cab Fleet
            </h2>
            <p className="mx-auto mt-3 max-w-[600px] text-[15px] leading-[1.6] text-[#526071]">
              Explore 11 clean, well-maintained vehicles for Patna airport
              transfers, city rides, weddings, and outstation tours.
            </p>
          </div>
        </div>
      )}

      {/* Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {FLEET_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-5 py-2 text-[12.5px] font-semibold transition-colors ${
                active
                  ? "bg-[#087FE5] text-white shadow-sm"
                  : "border border-[#E2E8F0] bg-white text-[#101722]/80 hover:border-[#087FE5] hover:text-[#087FE5]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Vehicle Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((car) => (
          <article
            key={car.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_12px_28px_-20px_rgba(16,23,34,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#087FE5]/40 hover:shadow-[0_24px_46px_-22px_rgba(8,127,229,0.22)]"
          >
            <Link
              href={`/cars/${car.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F7FA]"
            >
              <img
                src={car.image}
                alt={car.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-[#101722]/90 px-3 py-1 text-[11px] font-semibold text-white">
                {car.category}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-[19px] font-bold tracking-[-0.02em] text-[#101722]">
                <Link
                  href={`/cars/${car.slug}`}
                  className="hover:text-[#087FE5] transition-colors"
                >
                  {car.name}
                </Link>
              </h3>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12px] font-medium text-[#526071]">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-[#087FE5]" />
                  {car.seatingLabel}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Snowflake className="h-3.5 w-3.5 text-[#00B9F2]" />
                  AC
                </span>
              </div>

              <p className="mt-2.5 flex-1 text-[13px] leading-[1.6] text-[#526071]">
                {car.tagline}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <Link
                  href={`/cars/${car.slug}`}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F4F7FA] px-3 py-2.5 text-[12.5px] font-semibold text-[#101722] transition-colors hover:border-[#087FE5] hover:text-[#087FE5]"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                {onSelectCarForEnquiry ? (
                  <button
                    type="button"
                    onClick={() => onSelectCarForEnquiry(car)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#F5A000] px-3 py-2.5 text-[12.5px] font-bold text-[#101722] transition-colors hover:bg-[#ffb21a]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Book Now</span>
                  </button>
                ) : (
                  <a
                    href={getCarWhatsAppUrl(car)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#F5A000] px-3 py-2.5 text-[12.5px] font-bold text-[#101722] transition-colors hover:bg-[#ffb21a]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Book Now</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
