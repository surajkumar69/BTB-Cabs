import React from "react";
import type { CarBrand } from "@/data/cars";

interface BrandLogoProps {
  className?: string;
  height?: number;
  withFrame?: boolean;
}

/**
 * Renders the finalized uploaded BIG TRAVEL BAZAR / BTB cabs logo.
 * Uses a matching #101722 dark-navy badge frame on light backgrounds so the
 * logo glow and edges blend seamlessly without any harsh box cutoff.
 */
export function BrandLogo({
  className = "",
  height = 38,
  withFrame = true,
}: BrandLogoProps) {
  const imgStyle = { height: `${height}px`, width: "auto" };

  if (!withFrame) {
    return (
      <img
        src="/images/btb-logo-dark.jpg"
        alt="BIG TRAVEL BAZAR logo"
        style={imgStyle}
        className={`block object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-[#101722] px-2.5 py-1 shadow-[0_6px_18px_rgba(16,23,34,0.16)] ring-1 ring-white/10 ${className}`}
    >
      <img
        src="/images/btb-logo-dark.jpg"
        alt="BIG TRAVEL BAZAR logo"
        style={imgStyle}
        className="block object-contain select-none rounded-md"
      />
    </span>
  );
}

/** Crisp minimal brand badges for fleet makes in the hero carousel */
export function MakeMark({
  brand,
  active = false,
}: {
  brand: CarBrand;
  active?: boolean;
}) {
  const tone = active ? "text-[#087FE5]" : "text-[#7C8999]";

  if (brand === "Maruti Suzuki") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={tone}
        aria-hidden="true"
      >
        <path
          d="M27.2 6.5L13.5 12.8L22.2 18L10.8 23.4L8.8 29.5L22.5 23.2L13.8 18L25.2 12.6L27.2 6.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (brand === "Toyota") {
    return (
      <svg
        width="30"
        height="24"
        viewBox="0 0 42 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={tone}
        aria-hidden="true"
      >
        <ellipse
          cx="21"
          cy="15"
          rx="18.5"
          ry="12"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <ellipse
          cx="21"
          cy="11.5"
          rx="13.5"
          ry="5.2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <ellipse
          cx="21"
          cy="15"
          rx="5.2"
          ry="11.6"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (brand === "Kia") {
    return (
      <svg
        width="32"
        height="18"
        viewBox="0 0 48 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={tone}
        aria-hidden="true"
      >
        <path
          d="M5 18V6H9V11.2L15.4 6H20.6L13.2 12L21 18H15.6L9 12.8V18H5Z"
          fill="currentColor"
        />
        <path d="M23.5 18V6H27.5V18H23.5Z" fill="currentColor" />
        <path
          d="M31.5 18L37 6H41L46.5 18H42.3L41.2 15.3H36.8L35.7 18H31.5ZM37.9 12.3H40.1L39 9.5L37.9 12.3Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (brand === "Hyundai") {
    return (
      <svg
        width="32"
        height="22"
        viewBox="0 0 44 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={tone}
        aria-hidden="true"
      >
        <ellipse
          cx="22"
          cy="14"
          rx="19"
          ry="11"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M15 21L18.5 7M29 7L25.5 21M16.8 14.2C20.2 13.6 23.8 13.6 27.2 13.8"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (brand === "Mahindra") {
    return (
      <span
        className={`text-[10.5px] font-extrabold tracking-[0.06em] uppercase ${tone}`}
      >
        M&amp;M
      </span>
    );
  }

  if (brand === "Tata") {
    return (
      <span
        className={`text-[11px] font-extrabold tracking-[0.08em] uppercase ${tone}`}
      >
        TATA
      </span>
    );
  }

  // Force (Tempo Traveller)
  return (
    <span
      className={`text-[9.5px] font-extrabold tracking-[0.08em] uppercase ${tone}`}
    >
      FORCE
    </span>
  );
}
