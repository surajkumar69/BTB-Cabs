"use client";

import React, { useRef, useState } from "react";
import type { RentalCar } from "@/data/cars";
import { BUSINESS_INFO } from "@/data/site";
import { FleetGrid } from "./FleetGrid";
import { ServiceEnquiryForm } from "./ServiceEnquiryForm";

export function CabsPageClient() {
  const formRef = useRef<HTMLElement>(null);
  const [selectedCarId, setSelectedCarId] = useState<string | undefined>(
    undefined
  );

  const handleBookCar = (car: RentalCar) => {
    setSelectedCarId(car.id);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-10">
        <FleetGrid onSelectCarForEnquiry={handleBookCar} />
      </section>

      <section
        id="cab-enquiry"
        ref={formRef}
        className="mx-auto max-w-[920px] px-5 pb-16 md:px-10 scroll-mt-24"
      >
        <div className="mb-6 text-center">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
            BTB CABS · WHATSAPP BOOKING
          </p>
          <h2 className="mt-2 text-[26px] font-bold tracking-[-0.02em] text-[#101722]">
            Cab Booking Enquiry Form
          </h2>
          <p className="mt-1.5 text-[14.5px] text-[#526071]">
            Submitted directly to BTB Cabs WhatsApp desk:{" "}
            <strong className="text-[#087FE5] tabular-nums">
              {BUSINESS_INFO.cabPhone}
            </strong>
            .
          </p>
        </div>
        <ServiceEnquiryForm
          key={selectedCarId ?? "default"}
          service="cab-booking"
          defaultVehicleId={selectedCarId}
        />
      </section>
    </>
  );
}
