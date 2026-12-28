"use client";

import React, { useMemo, useState } from "react";
import { TOUR_PACKAGES, type PackageCategory } from "@/data/packages";
import { PackageCard } from "./PackageCard";

export function PackagesPageClient() {
  const [filter, setFilter] = useState<"All" | PackageCategory>("All");

  const visible = useMemo(() => {
    if (filter === "All") return TOUR_PACKAGES;
    return TOUR_PACKAGES.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div>
      <div className="mb-9 flex flex-wrap items-center justify-center gap-2.5">
        {(["All", "Domestic", "International"] as const).map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`cursor-pointer rounded-full px-6 py-2.5 text-[13px] font-semibold transition-colors ${
                active
                  ? "bg-[#087FE5] text-white shadow-sm"
                  : "border border-[#E2E8F0] bg-white text-[#101722] hover:border-[#087FE5] hover:text-[#087FE5]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((pkg) => (
          <PackageCard key={pkg.slug} pkg={pkg} />
        ))}
      </div>
    </div>
  );
}
