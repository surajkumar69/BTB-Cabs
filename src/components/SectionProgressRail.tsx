"use client";

import React, { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "services", label: "Services" },
  { id: "fleet", label: "Fleet" },
  { id: "features", label: "Why Us" },
  { id: "footer", label: "Contact" },
];

export function SectionProgressRail() {
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0.01 }
    );

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Section progress"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex"
    >
      {SECTIONS.map((s) => {
        const active = activeId === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => handleJump(s.id)}
            title={s.label}
            aria-label={`Jump to ${s.label}`}
            className="group relative flex h-4 w-4 cursor-pointer items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? "h-2.5 w-2.5 bg-[#087FE5] ring-4 ring-[#087FE5]/20"
                  : "h-1.5 w-1.5 bg-[#7C8999]/50 group-hover:bg-[#F5A000]"
              }`}
            />
            <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md bg-[#101722] px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
              {s.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
