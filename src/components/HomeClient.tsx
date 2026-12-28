"use client";

import React, { useState } from "react";
import type { RentalCar, TravelServiceId } from "@/data/cars";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ModernAppSection } from "./ModernAppSection";
import { FleetSection } from "./FleetSection";
import { FeaturesSection } from "./FeaturesSection";
import { CTASection } from "./CTASection";
import { Footer } from "./Footer";
import { BookingModal } from "./BookingModal";

export function HomeClient() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingCar, setBookingCar] = useState<RentalCar | undefined>(undefined);
  const [bookingService, setBookingService] =
    useState<TravelServiceId>("cab-booking");

  const openBooking = (service: TravelServiceId = "cab-booking", car?: RentalCar) => {
    setBookingService(service);
    setBookingCar(car);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <Navbar onOpenBooking={() => openBooking("cab-booking")} />

      <main>
        <HeroSection />
        <ModernAppSection onOpenBooking={(svc) => openBooking(svc ?? "flight-booking")} />
        <FleetSection onBookCar={(car) => openBooking("cab-booking", car)} />
        <FeaturesSection />
        <CTASection onOpenBooking={() => openBooking("flight-booking")} />
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialCar={bookingCar}
        initialService={bookingService}
      />
    </div>
  );
}
