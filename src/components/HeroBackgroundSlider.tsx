"use client";

import React, { useEffect, useState } from "react";

interface HeroSlide {
  src: string;
  label: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    src: "/images/hero/hero-coastal-flight.webp",
    label: "Coastal mountains and flight destination",
  },
  {
    src: "/images/hero/hero-kashmir.webp",
    label: "Kashmir Dal Lake shikara and snow-capped peaks",
  },
  {
    src: "/images/hero/hero-dubai.webp",
    label: "Dubai skyline and Burj Khalifa at twilight",
  },
  {
    src: "/images/hero/hero-kerala.webp",
    label: "Kerala backwaters houseboat and palm trees",
  },
];

const SLIDE_INTERVAL_MS = 4500;

export function HeroBackgroundSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  return (
    <>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt=""
              width={1344}
              height={756}
              decoding={index === 0 ? "sync" : "async"}
              fetchPriority={index === 0 ? "high" : "low"}
              className={`absolute inset-0 h-full w-full object-cover object-center ${
                isActive
                  ? "opacity-100 motion-safe:scale-[1.04]"
                  : "opacity-0 motion-safe:scale-100"
              }`}
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: isActive ? "1000ms, 5000ms" : "1000ms, 1000ms",
                transitionTimingFunction: "ease-in-out, ease-out",
              }}
            />
          );
        })}

        {/* Subtle dark gradient overlays to keep foreground text & indicators readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#101722]/92 via-[#101722]/70 to-[#101722]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101722]/55 via-transparent to-transparent" />
      </div>

      {/* Bottom slider indicators (positioned above the -mt-10 overlapping service cards) */}
      <nav
        aria-label="Hero background slides"
        className="absolute bottom-[46px] left-1/2 z-20 flex -translate-x-1/2 items-center gap-0.5 sm:bottom-[50px]"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show slide ${index + 1} of ${HERO_SLIDES.length}: ${slide.label}`}
              aria-current={isActive ? "true" : undefined}
              className="group flex h-6 min-w-[24px] cursor-pointer items-center justify-center rounded-full px-1 touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B9F2]"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-[#F5A000] shadow-[0_0_10px_rgba(245,160,0,0.55)]"
                    : "w-2 bg-white/55 group-hover:bg-white/85"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
