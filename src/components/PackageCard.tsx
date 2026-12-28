import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, MessageCircle } from "lucide-react";
import type { TourPackage } from "@/data/packages";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/site";

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  const waUrl = buildWhatsAppUrl(
    BUSINESS_INFO.flightTourWhatsapp,
    `Hello BIG TRAVEL BAZAR, I would like to enquire about the ${pkg.title} (${pkg.category}). Please share the finalized itinerary and pricing.`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_12px_30px_-20px_rgba(16,23,34,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#087FE5]/40 hover:shadow-[0_24px_48px_-22px_rgba(8,127,229,0.22)]">
      <Link
        href={`/packages/${pkg.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F7FA]"
      >
        <img
          src={pkg.image}
          alt={pkg.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <span
          className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-sm ${
            pkg.category === "International"
              ? "bg-[#F5A000] text-[#101722]"
              : "bg-[#087FE5] text-white"
          }`}
        >
          {pkg.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#526071]">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#087FE5]" />
            {pkg.duration}
          </span>
          {pkg.startingPrice ? (
            <span className="font-bold text-[#101722]">{pkg.startingPrice}</span>
          ) : (
            <span className="font-semibold text-[#087FE5]">Price on Enquiry</span>
          )}
        </div>

        <h3 className="mt-2.5 text-[19px] font-bold tracking-[-0.02em] text-[#101722]">
          <Link
            href={`/packages/${pkg.slug}`}
            className="hover:text-[#087FE5] transition-colors"
          >
            {pkg.destination}
          </Link>
        </h3>

        <p className="mt-2 flex-1 text-[13.5px] leading-[1.6] text-[#526071]">
          {pkg.shortDescription}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <Link
            href={`/packages/${pkg.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F4F7FA] px-3 py-2.5 text-[12.5px] font-semibold text-[#101722] transition-colors hover:border-[#087FE5] hover:text-[#087FE5]"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#F5A000] px-3 py-2.5 text-[12.5px] font-bold text-[#101722] transition-colors hover:bg-[#ffb21a]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>Enquire Now</span>
          </a>
        </div>
      </div>
    </article>
  );
}
