import React from "react";
import { BUSINESS_INFO } from "@/data/site";

interface BrandLogoProps {
  variant?: "main" | "cabs";
  height?: number;
  className?: string;
}

/**
 * Renders the ORIGINAL uploaded logos with transparent backgrounds so they
 * blend cleanly onto both dark navy and light sections without any box.
 */
export function BrandLogo({
  variant = "main",
  height = 56,
  className = "",
}: BrandLogoProps) {
  const src =
    variant === "cabs" ? BUSINESS_INFO.cabLogo : BUSINESS_INFO.mainLogo;
  const alt =
    variant === "cabs" ? "BTB Cabs logo" : "BIG TRAVEL BAZAR logo";

  return (
    <img
      src={src}
      alt={alt}
      style={{ height: `${height}px`, width: "auto" }}
      className={`block max-w-full object-contain select-none ${className}`}
    />
  );
}
