import React from "react";
import { BUSINESS_INFO } from "@/data/site";

interface BrandLogoProps {
  variant?: "main" | "cabs";
  height?: number;
  className?: string;
  framed?: boolean;
}

/**
 * Renders the ORIGINAL uploaded logos without redesign, distortion, cropping,
 * or text changes. Uses object-contain inside a seamless #101722 container when
 * placed on light backgrounds so the dark navy logo backdrop blends naturally.
 */
export function BrandLogo({
  variant = "main",
  height = 42,
  className = "",
  framed = false,
}: BrandLogoProps) {
  const src =
    variant === "cabs" ? BUSINESS_INFO.cabLogo : BUSINESS_INFO.mainLogo;
  const alt =
    variant === "cabs"
      ? "BTB Cabs logo"
      : "BIG TRAVEL BAZAR logo";

  const img = (
    <img
      src={src}
      alt={alt}
      style={{ height: `${height}px`, width: "auto" }}
      className={`block max-w-full object-contain select-none ${framed ? "" : className}`}
    />
  );

  if (!framed) return img;

  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-[#101722] p-2 shadow-[0_8px_22px_rgba(16,23,34,0.16)] ${className}`}
    >
      {img}
    </span>
  );
}
