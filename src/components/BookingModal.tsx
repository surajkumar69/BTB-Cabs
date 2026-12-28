"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  User,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  getServicePhone,
  getServiceWhatsAppNumber,
  PICKUP_CITIES,
  RENTAL_CARS,
  TRAVEL_SERVICES,
  type RentalCar,
  type TravelServiceId,
} from "@/data/cars";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCar?: RentalCar;
  initialService?: TravelServiceId;
}

function addDaysISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

export function BookingModal({
  isOpen,
  onClose,
  initialCar,
  initialService = "cab-booking",
}: BookingModalProps) {
  const [selectedService, setSelectedService] =
    useState<TravelServiceId>(initialService);
  const [selectedCarId, setSelectedCarId] = useState<string | null>(null);
  const [city, setCity] = useState(PICKUP_CITIES[0]);
  const [travelDate, setTravelDate] = useState(() => addDaysISO(1));
  const [returnDate, setReturnDate] = useState(() => addDaysISO(3));
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedService(initialCar ? "cab-booking" : initialService);
    }
  }, [isOpen, initialCar, initialService]);

  const activeCarId = selectedCarId ?? initialCar?.id ?? RENTAL_CARS[0].id;

  const handleClose = () => {
    setSubmitted(false);
    setSelectedCarId(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        setSelectedCarId(null);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const car = useMemo(
    () => RENTAL_CARS.find((c) => c.id === activeCarId) ?? RENTAL_CARS[0],
    [activeCarId]
  );

  const activeService = useMemo(
    () =>
      TRAVEL_SERVICES.find((s) => s.id === selectedService) ??
      TRAVEL_SERVICES[3],
    [selectedService]
  );

  const whatsappNumber = getServiceWhatsAppNumber(selectedService);
  const displayPhone = getServicePhone(selectedService);

  const prefilledMessage = useMemo(() => {
    const parts = [
      `Hello ${BUSINESS_INFO.name}, I would like to enquire about ${activeService.title}.`,
    ];
    if (selectedService === "cab-booking") {
      parts.push(`Vehicle: ${car.name}`);
      parts.push(`Pickup Location: ${city}`);
    }
    if (travelDate) parts.push(`Start Date: ${travelDate}`);
    if (selectedService !== "passport-assistance" && returnDate) {
      parts.push(`Return Date: ${returnDate}`);
    }
    if (fullName.trim()) parts.push(`Name: ${fullName.trim()}`);
    if (phone.trim()) parts.push(`Phone: ${phone.trim()}`);
    if (notes.trim()) parts.push(`Details: ${notes.trim()}`);
    return parts.join("\n");
  }, [
    activeService.title,
    car.name,
    city,
    fullName,
    notes,
    phone,
    returnDate,
    selectedService,
    travelDate,
  ]);

  const whatsappHref = useMemo(
    () => buildWhatsAppUrl(whatsappNumber, prefilledMessage),
    [whatsappNumber, prefilledMessage]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Booking enquiry"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[#101722]/65 backdrop-blur-sm"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[580px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-white p-6 sm:p-8 shadow-[0_40px_100px_-20px_rgba(16,23,34,0.45)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close booking enquiry"
              className="absolute right-5 top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F4F7FA] text-[#101722] transition-colors hover:bg-[#101722] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#087FE5]/12 text-[#087FE5]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-[24px] font-bold tracking-[-0.03em] text-[#101722]">
                  Ready on WhatsApp
                </h3>
                <p className="mx-auto mt-2 max-w-[390px] text-[14px] leading-[1.6] text-[#526071]">
                  Thank you, <strong className="text-[#101722]">{fullName}</strong>.
                  Your{" "}
                  <strong className="text-[#101722]">{activeService.title}</strong>{" "}
                  enquiry is routed to{" "}
                  <strong className="text-[#087FE5] tabular-nums">
                    +91 {displayPhone}
                  </strong>
                  .
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-7 py-3 text-[13.5px] font-bold text-[#101722] hover:bg-[#e09200]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] px-7 py-3 text-[13.5px] font-semibold text-[#101722] hover:bg-[#F4F7FA]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
                  BIG TRAVEL BAZAR · PATNA
                </p>
                <h3 className="mt-1.5 text-[24px] font-bold tracking-[-0.03em] text-[#101722]">
                  Book or Send Enquiry
                </h3>

                {/* Service selector pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {TRAVEL_SERVICES.map((svc) => {
                    const active = svc.id === selectedService;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => setSelectedService(svc.id)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition-colors ${
                          active
                            ? "bg-[#087FE5] text-white"
                            : "bg-[#F4F7FA] text-[#526071] hover:text-[#101722]"
                        }`}
                      >
                        {svc.shortTitle}
                      </button>
                    );
                  })}
                </div>

                {/* Selected vehicle mini-preview when Cab Booking is active */}
                {selectedService === "cab-booking" && (
                  <div className="mt-4 flex items-center gap-4 rounded-2xl bg-[#F4F7FA] p-3">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="h-16 w-24 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-[#526071]">
                        {car.brand} · {car.seatingLabel} · {car.category}
                      </p>
                      <p className="truncate text-[15px] font-bold text-[#101722]">
                        {car.name}
                      </p>
                      <p className="text-[11.5px] font-semibold text-[#087FE5]">
                        Cab Desk: {BUSINESS_INFO.cabPhone}
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                  {selectedService === "cab-booking" && (
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1.5 block text-[12px] font-semibold text-[#101722]">
                          Select Vehicle
                        </span>
                        <select
                          value={activeCarId}
                          onChange={(e) => setSelectedCarId(e.target.value)}
                          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] outline-none focus:border-[#087FE5]"
                        >
                          {RENTAL_CARS.map((item) => (
                            <option key={item.id} value={item.id}>
                              {item.name} ({item.seatingLabel})
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="mb-1.5 flex items-center gap-1 text-[12px] font-semibold text-[#101722]">
                          <MapPin className="h-3.5 w-3.5 text-[#087FE5]" />
                          Pickup Location
                        </span>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] outline-none focus:border-[#087FE5]"
                        >
                          {PICKUP_CITIES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  )}

                  {/* Dates */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1 text-[12px] font-semibold text-[#101722]">
                        <Calendar className="h-3.5 w-3.5 text-[#087FE5]" />
                        {selectedService === "passport-assistance"
                          ? "Preferred Appointment Date"
                          : "Travel / Pickup Date"}
                      </span>
                      <input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] outline-none focus:border-[#087FE5]"
                      />
                    </label>

                    {selectedService !== "passport-assistance" && (
                      <label className="block">
                        <span className="mb-1.5 flex items-center gap-1 text-[12px] font-semibold text-[#101722]">
                          <Calendar className="h-3.5 w-3.5 text-[#087FE5]" />
                          Return Date
                        </span>
                        <input
                          type="date"
                          value={returnDate}
                          min={travelDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] outline-none focus:border-[#087FE5]"
                        />
                      </label>
                    )}
                  </div>

                  {/* Contact fields */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 flex items-center gap-1 text-[12px] font-semibold text-[#101722]">
                        <User className="h-3.5 w-3.5 text-[#087FE5]" />
                        Full Name *
                      </span>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        required
                        className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] placeholder:text-[#7C8999] outline-none focus:border-[#087FE5]"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[12px] font-semibold text-[#101722]">
                        Phone Number *
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        required
                        className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] placeholder:text-[#7C8999] outline-none focus:border-[#087FE5]"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-[12px] font-semibold text-[#101722]">
                      Destination / Route / Notes (Optional)
                    </span>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        selectedService === "flight-booking"
                          ? "e.g., Patna to Delhi, 2 passengers"
                          : selectedService === "cab-booking"
                          ? "e.g., Patna Airport to Bodh Gaya"
                          : "Share any specific requirements"
                      }
                      className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] placeholder:text-[#7C8999] outline-none focus:border-[#087FE5]"
                    />
                  </label>

                  {/* WhatsApp Desk Summary & Submit */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-[#101722] px-5 py-4 text-white">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#00B9F2]">
                        {activeService.deskLabel}
                      </p>
                      <p className="text-[19px] font-bold tabular-nums leading-tight">
                        +91 {displayPhone}
                      </p>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F5A000] px-5 py-2.5 text-[13px] font-bold text-[#101722] transition-colors hover:bg-[#e09200]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send on WhatsApp</span>
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
