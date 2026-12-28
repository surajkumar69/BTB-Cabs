"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  getServicePhone,
  getServiceWhatsAppNumber,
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

interface SummaryField {
  label: string;
  value: string;
}

function addDaysISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

const INPUT_CLASS =
  "w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] placeholder:text-[#7C8999] outline-none transition-colors focus:border-[#087FE5] focus:ring-2 focus:ring-[#087FE5]/15";
const ERROR_INPUT_CLASS =
  "w-full rounded-xl border border-red-500 bg-white px-3.5 py-2.5 text-[13.5px] text-[#101722] placeholder:text-[#7C8999] outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15";
const LABEL_CLASS = "mb-1.5 block text-[12px] font-semibold text-[#101722]";

const FLIGHT_CLASSES = [
  "Economy",
  "Premium Economy",
  "Business",
  "First Class",
];

const PASSPORT_SERVICES = [
  "New Passport",
  "Passport Renewal",
  "Re-issue (Expired / Damaged / Lost)",
  "Tatkal Passport Assistance",
  "Police Clearance Certificate (PCC)",
  "Document & Appointment Guidance",
];

export function BookingModal({
  isOpen,
  onClose,
  initialCar,
  initialService = "cab-booking",
}: BookingModalProps) {
  const [selectedService, setSelectedService] =
    useState<TravelServiceId>(initialService);

  // Common contact fields
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  // A. Flight Booking fields
  const [fromCity, setFromCity] = useState("Patna");
  const [toCity, setToCity] = useState("");
  const [departureDate, setDepartureDate] = useState(() => addDaysISO(2));
  const [flightReturnDate, setFlightReturnDate] = useState("");
  const [flightPassengers, setFlightPassengers] = useState("1");
  const [travelClass, setTravelClass] = useState(FLIGHT_CLASSES[0]);
  const [flightNotes, setFlightNotes] = useState("");

  // B. Tour Package fields
  const [tourDestination, setTourDestination] = useState("");
  const [tourDate, setTourDate] = useState(() => addDaysISO(7));
  const [tourAdults, setTourAdults] = useState("2");
  const [tourChildren, setTourChildren] = useState("0");
  const [tourDays, setTourDays] = useState("5");
  const [tourNotes, setTourNotes] = useState("");

  // C. Passport Assistance fields
  const [passportService, setPassportService] = useState(PASSPORT_SERVICES[0]);
  const [passportCity, setPassportCity] = useState("Patna");
  const [passportNotes, setPassportNotes] = useState("");

  // D. Hotel Booking fields
  const [hotelLocation, setHotelLocation] = useState("");
  const [checkInDate, setCheckInDate] = useState(() => addDaysISO(2));
  const [checkOutDate, setCheckOutDate] = useState(() => addDaysISO(4));
  const [hotelGuests, setHotelGuests] = useState("2");
  const [hotelRooms, setHotelRooms] = useState("1");
  const [hotelNotes, setHotelNotes] = useState("");

  // E. Cab Booking fields
  const [pickupLocation, setPickupLocation] = useState("Patna");
  const [dropLocation, setDropLocation] = useState("");
  const [pickupDate, setPickupDate] = useState(() => addDaysISO(1));
  const [pickupTime, setPickupTime] = useState("09:00");
  const [selectedCarId, setSelectedCarId] = useState<string>(
    initialCar?.id ?? RENTAL_CARS[0].id
  );
  const [cabPassengers, setCabPassengers] = useState("4");
  const [tripType, setTripType] = useState<"One Way" | "Round Trip">("One Way");
  const [cabNotes, setCabNotes] = useState("");

  // Validation & submission state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedService(initialCar ? "cab-booking" : initialService);
      if (initialCar) setSelectedCarId(initialCar.id);
      setErrors({});
      setSubmitted(false);
      setCopied(false);
    }
  }, [isOpen, initialCar, initialService]);

  const handleClose = () => {
    setSubmitted(false);
    setErrors({});
    setCopied(false);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const activeService = useMemo(
    () =>
      TRAVEL_SERVICES.find((s) => s.id === selectedService) ??
      TRAVEL_SERVICES[3],
    [selectedService]
  );

  const selectedCar = useMemo(
    () => RENTAL_CARS.find((c) => c.id === selectedCarId) ?? RENTAL_CARS[0],
    [selectedCarId]
  );

  const whatsappNumber = getServiceWhatsAppNumber(selectedService);
  const displayPhone = getServicePhone(selectedService);

  const clearError = (key: string) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const summaryFields: SummaryField[] = useMemo(() => {
    const base: SummaryField[] = [
      { label: "Service", value: activeService.title },
      { label: "Full Name", value: fullName.trim() },
      { label: "Mobile Number", value: mobile.trim() },
      { label: "Email Address", value: email.trim() },
    ];

    if (selectedService === "flight-booking") {
      base.push(
        { label: "From City", value: fromCity.trim() },
        { label: "To City", value: toCity.trim() },
        { label: "Departure Date", value: departureDate },
        ...(flightReturnDate
          ? [{ label: "Return Date", value: flightReturnDate }]
          : []),
        { label: "Passengers", value: flightPassengers },
        { label: "Travel Class", value: travelClass },
        ...(flightNotes.trim()
          ? [{ label: "Additional Requirements", value: flightNotes.trim() }]
          : [])
      );
    } else if (selectedService === "tour-packages") {
      base.push(
        { label: "Destination", value: tourDestination.trim() },
        { label: "Travel Date", value: tourDate },
        { label: "Adults", value: tourAdults },
        { label: "Children", value: tourChildren || "0" },
        { label: "Number of Days", value: tourDays },
        ...(tourNotes.trim()
          ? [{ label: "Additional Requirements", value: tourNotes.trim() }]
          : [])
      );
    } else if (selectedService === "passport-assistance") {
      base.push(
        { label: "Service Required", value: passportService },
        { label: "City", value: passportCity.trim() },
        ...(passportNotes.trim()
          ? [{ label: "Additional Information", value: passportNotes.trim() }]
          : [])
      );
    } else if (selectedService === "hotel-booking") {
      base.push(
        { label: "Destination / Hotel Location", value: hotelLocation.trim() },
        { label: "Check-in Date", value: checkInDate },
        { label: "Check-out Date", value: checkOutDate },
        { label: "Guests", value: hotelGuests },
        { label: "Rooms", value: hotelRooms },
        ...(hotelNotes.trim()
          ? [{ label: "Additional Requirements", value: hotelNotes.trim() }]
          : [])
      );
    } else {
      base.push(
        { label: "Trip Type", value: tripType },
        { label: "Vehicle", value: `${selectedCar.name} (${selectedCar.seatingLabel})` },
        { label: "Pickup Location", value: pickupLocation.trim() },
        { label: "Drop Location", value: dropLocation.trim() },
        { label: "Pickup Date", value: pickupDate },
        { label: "Pickup Time", value: pickupTime },
        { label: "Passengers", value: cabPassengers },
        ...(cabNotes.trim()
          ? [{ label: "Additional Requirements", value: cabNotes.trim() }]
          : [])
      );
    }

    return base;
  }, [
    activeService.title,
    cabNotes,
    cabPassengers,
    checkInDate,
    checkOutDate,
    departureDate,
    dropLocation,
    email,
    flightNotes,
    flightPassengers,
    flightReturnDate,
    fromCity,
    fullName,
    hotelGuests,
    hotelLocation,
    hotelNotes,
    hotelRooms,
    mobile,
    passportCity,
    passportNotes,
    passportService,
    pickupDate,
    pickupLocation,
    pickupTime,
    selectedCar.name,
    selectedCar.seatingLabel,
    selectedService,
    toCity,
    tourAdults,
    tourChildren,
    tourDate,
    tourDays,
    tourDestination,
    tourNotes,
    travelClass,
    tripType,
  ]);

  const enquiryMessage = useMemo(() => {
    const lines = summaryFields.map((f) => `${f.label}: ${f.value}`);
    return `Hello ${BUSINESS_INFO.name}, I would like to submit an enquiry:\n\n${lines.join("\n")}`;
  }, [summaryFields]);

  const whatsappHref = useMemo(
    () => buildWhatsAppUrl(whatsappNumber, enquiryMessage),
    [whatsappNumber, enquiryMessage]
  );

  const mailtoHref = useMemo(() => {
    const subject = `${activeService.title} Enquiry - ${fullName.trim() || BUSINESS_INFO.name}`;
    return `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryMessage)}`;
  }, [activeService.title, enquiryMessage, fullName]);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    const digits = mobile.replace(/\D/g, "");
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!fullName.trim()) next.fullName = "Full name is required.";
    if (digits.length < 10)
      next.mobile = "Enter a valid mobile number (at least 10 digits).";
    if (!email.trim() || !emailRegex.test(email.trim()))
      next.email = "Enter a valid email address.";

    if (selectedService === "flight-booking") {
      if (!fromCity.trim()) next.fromCity = "From city is required.";
      if (!toCity.trim()) next.toCity = "To city is required.";
      if (!departureDate) next.departureDate = "Departure date is required.";
      if (flightReturnDate && flightReturnDate < departureDate)
        next.flightReturnDate = "Return date cannot be before departure date.";
      if (Number(flightPassengers) < 1)
        next.flightPassengers = "Enter at least 1 passenger.";
    } else if (selectedService === "tour-packages") {
      if (!tourDestination.trim())
        next.tourDestination = "Destination is required.";
      if (!tourDate) next.tourDate = "Travel date is required.";
      if (Number(tourAdults) < 1) next.tourAdults = "At least 1 adult is required.";
      if (Number(tourDays) < 1) next.tourDays = "Enter at least 1 day.";
    } else if (selectedService === "passport-assistance") {
      if (!passportService.trim())
        next.passportService = "Select the required passport service.";
      if (!passportCity.trim()) next.passportCity = "City is required.";
    } else if (selectedService === "hotel-booking") {
      if (!hotelLocation.trim())
        next.hotelLocation = "Destination or hotel location is required.";
      if (!checkInDate) next.checkInDate = "Check-in date is required.";
      if (!checkOutDate) next.checkOutDate = "Check-out date is required.";
      if (checkInDate && checkOutDate && checkOutDate <= checkInDate)
        next.checkOutDate = "Check-out date must be after check-in date.";
      if (Number(hotelGuests) < 1)
        next.hotelGuests = "At least 1 guest is required.";
      if (Number(hotelRooms) < 1)
        next.hotelRooms = "At least 1 room is required.";
    } else {
      if (!pickupLocation.trim())
        next.pickupLocation = "Pickup location is required.";
      if (!dropLocation.trim()) next.dropLocation = "Drop location is required.";
      if (!pickupDate) next.pickupDate = "Pickup date is required.";
      if (!pickupTime) next.pickupTime = "Pickup time is required.";
      if (Number(cabPassengers) < 1)
        next.cabPassengers = "At least 1 passenger is required.";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(enquiryMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const switchService = (svcId: TravelServiceId) => {
    setSelectedService(svcId);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeService.title} enquiry form`}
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
            className="relative z-10 w-full max-w-[640px] max-h-[92vh] overflow-y-auto rounded-[28px] bg-white p-5 sm:p-8 shadow-[0_40px_100px_-20px_rgba(16,23,34,0.45)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close booking enquiry"
              className="absolute right-4 top-4 sm:right-5 sm:top-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F4F7FA] text-[#101722] transition-colors hover:bg-[#101722] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-4">
                <div className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#087FE5]/12 text-[#087FE5]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#101722]">
                    {activeService.title} Enquiry Ready
                  </h3>
                  <p className="mx-auto mt-2 max-w-[440px] text-[13.5px] leading-[1.6] text-[#526071]">
                    Thank you, <strong className="text-[#101722]">{fullName}</strong>.
                    A WhatsApp message has been opened for our{" "}
                    <strong className="text-[#101722]">
                      {activeService.deskLabel}
                    </strong>{" "}
                    (<strong className="text-[#087FE5] tabular-nums">+91 {displayPhone}</strong>).
                    Please tap <strong>Send</strong> in WhatsApp to deliver your request.
                  </p>
                </div>

                {/* Submitted Summary */}
                <div className="mt-5 max-h-[220px] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-[#F4F7FA] p-4 text-[12.5px] space-y-1.5">
                  {summaryFields.map((field) => (
                    <div
                      key={field.label}
                      className="flex items-start justify-between gap-4 border-b border-[#E2E8F0]/70 pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <span className="shrink-0 font-medium text-[#526071]">
                        {field.label}
                      </span>
                      <span className="text-right font-semibold text-[#101722] break-words">
                        {field.value}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-center text-[11.5px] text-[#526071]">
                  Note: No server database is connected yet — enquiries are sent directly via WhatsApp or email.
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-5 py-2.5 text-[13px] font-bold text-[#101722] hover:bg-[#e09200]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open WhatsApp</span>
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#087FE5] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#066cc2]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-[13px] font-semibold text-[#101722] hover:bg-[#F4F7FA]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#087FE5]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span>{copied ? "Copied" : "Copy Details"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] px-5 py-2.5 text-[13px] font-semibold text-[#526071] hover:bg-[#F4F7FA]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#087FE5]">
                  {BUSINESS_INFO.name} · PATNA
                </p>
                <h3 className="mt-1 text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#101722] pr-8">
                  {activeService.title} Enquiry
                </h3>

                {/* Service Switcher Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {TRAVEL_SERVICES.map((svc) => {
                    const active = svc.id === selectedService;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => switchService(svc.id)}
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

                {/* Form */}
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3.5">
                  {/* Common Contact Fields */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="btb-fullname" className={LABEL_CLASS}>
                        Full Name *
                      </label>
                      <input
                        id="btb-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearError("fullName");
                        }}
                        placeholder="Enter your full name"
                        className={errors.fullName ? ERROR_INPUT_CLASS : INPUT_CLASS}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[11px] text-red-600">{errors.fullName}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="btb-mobile" className={LABEL_CLASS}>
                        Mobile Number *
                      </label>
                      <input
                        id="btb-mobile"
                        type="tel"
                        value={mobile}
                        onChange={(e) => {
                          setMobile(e.target.value);
                          clearError("mobile");
                        }}
                        placeholder="+91 XXXXX XXXXX"
                        className={errors.mobile ? ERROR_INPUT_CLASS : INPUT_CLASS}
                      />
                      {errors.mobile && (
                        <p className="mt-1 text-[11px] text-red-600">{errors.mobile}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="btb-email" className={LABEL_CLASS}>
                      Email Address *
                    </label>
                    <input
                      id="btb-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError("email");
                      }}
                      placeholder="you@example.com"
                      className={errors.email ? ERROR_INPUT_CLASS : INPUT_CLASS}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>
                    )}
                  </div>

                  {/* A. FLIGHT BOOKING FORM */}
                  {selectedService === "flight-booking" && (
                    <>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="btb-from" className={LABEL_CLASS}>
                            From City *
                          </label>
                          <input
                            id="btb-from"
                            type="text"
                            value={fromCity}
                            onChange={(e) => {
                              setFromCity(e.target.value);
                              clearError("fromCity");
                            }}
                            placeholder="e.g., Patna (PAT)"
                            className={errors.fromCity ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.fromCity && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.fromCity}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-to" className={LABEL_CLASS}>
                            To City *
                          </label>
                          <input
                            id="btb-to"
                            type="text"
                            value={toCity}
                            onChange={(e) => {
                              setToCity(e.target.value);
                              clearError("toCity");
                            }}
                            placeholder="e.g., New Delhi (DEL)"
                            className={errors.toCity ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.toCity && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.toCity}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="btb-dep" className={LABEL_CLASS}>
                            Departure Date *
                          </label>
                          <input
                            id="btb-dep"
                            type="date"
                            value={departureDate}
                            onChange={(e) => {
                              setDepartureDate(e.target.value);
                              clearError("departureDate");
                            }}
                            className={errors.departureDate ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.departureDate && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.departureDate}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-ret" className={LABEL_CLASS}>
                            Return Date (Optional)
                          </label>
                          <input
                            id="btb-ret"
                            type="date"
                            min={departureDate}
                            value={flightReturnDate}
                            onChange={(e) => {
                              setFlightReturnDate(e.target.value);
                              clearError("flightReturnDate");
                            }}
                            className={errors.flightReturnDate ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.flightReturnDate && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.flightReturnDate}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="btb-fpass" className={LABEL_CLASS}>
                            Number of Passengers *
                          </label>
                          <input
                            id="btb-fpass"
                            type="number"
                            min={1}
                            max={50}
                            value={flightPassengers}
                            onChange={(e) => {
                              setFlightPassengers(e.target.value);
                              clearError("flightPassengers");
                            }}
                            className={errors.flightPassengers ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.flightPassengers && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.flightPassengers}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-class" className={LABEL_CLASS}>
                            Travel Class *
                          </label>
                          <select
                            id="btb-class"
                            value={travelClass}
                            onChange={(e) => setTravelClass(e.target.value)}
                            className={INPUT_CLASS}
                          >
                            {FLIGHT_CLASSES.map((cls) => (
                              <option key={cls} value={cls}>
                                {cls}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="btb-fnotes" className={LABEL_CLASS}>
                          Additional Requirements
                        </label>
                        <textarea
                          id="btb-fnotes"
                          rows={2}
                          value={flightNotes}
                          onChange={(e) => setFlightNotes(e.target.value)}
                          placeholder="Preferred airline, timing, meal or baggage needs..."
                          className={INPUT_CLASS}
                        />
                      </div>
                    </>
                  )}

                  {/* B. TOUR PACKAGE BOOKING FORM */}
                  {selectedService === "tour-packages" && (
                    <>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="btb-tour-dest" className={LABEL_CLASS}>
                            Destination *
                          </label>
                          <input
                            id="btb-tour-dest"
                            type="text"
                            value={tourDestination}
                            onChange={(e) => {
                              setTourDestination(e.target.value);
                              clearError("tourDestination");
                            }}
                            placeholder="e.g., Goa, Kerala, Kashmir, Dubai"
                            className={errors.tourDestination ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.tourDestination && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.tourDestination}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-tour-date" className={LABEL_CLASS}>
                            Travel Date *
                          </label>
                          <input
                            id="btb-tour-date"
                            type="date"
                            value={tourDate}
                            onChange={(e) => {
                              setTourDate(e.target.value);
                              clearError("tourDate");
                            }}
                            className={errors.tourDate ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.tourDate && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.tourDate}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label htmlFor="btb-adults" className={LABEL_CLASS}>
                            Adults *
                          </label>
                          <input
                            id="btb-adults"
                            type="number"
                            min={1}
                            max={100}
                            value={tourAdults}
                            onChange={(e) => {
                              setTourAdults(e.target.value);
                              clearError("tourAdults");
                            }}
                            className={errors.tourAdults ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.tourAdults && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.tourAdults}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-children" className={LABEL_CLASS}>
                            Children
                          </label>
                          <input
                            id="btb-children"
                            type="number"
                            min={0}
                            max={50}
                            value={tourChildren}
                            onChange={(e) => setTourChildren(e.target.value)}
                            className={INPUT_CLASS}
                          />
                        </div>
                        <div>
                          <label htmlFor="btb-days" className={LABEL_CLASS}>
                            Days *
                          </label>
                          <input
                            id="btb-days"
                            type="number"
                            min={1}
                            max={60}
                            value={tourDays}
                            onChange={(e) => {
                              setTourDays(e.target.value);
                              clearError("tourDays");
                            }}
                            className={errors.tourDays ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.tourDays && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.tourDays}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="btb-tnotes" className={LABEL_CLASS}>
                          Additional Requirements
                        </label>
                        <textarea
                          id="btb-tnotes"
                          rows={2}
                          value={tourNotes}
                          onChange={(e) => setTourNotes(e.target.value)}
                          placeholder="Budget range, hotel category, sightseeing preferences..."
                          className={INPUT_CLASS}
                        />
                      </div>
                    </>
                  )}

                  {/* C. PASSPORT ASSISTANCE FORM */}
                  {selectedService === "passport-assistance" && (
                    <>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="btb-pservice" className={LABEL_CLASS}>
                            Service Required *
                          </label>
                          <select
                            id="btb-pservice"
                            value={passportService}
                            onChange={(e) => {
                              setPassportService(e.target.value);
                              clearError("passportService");
                            }}
                            className={errors.passportService ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          >
                            {PASSPORT_SERVICES.map((svc) => (
                              <option key={svc} value={svc}>
                                {svc}
                              </option>
                            ))}
                          </select>
                          {errors.passportService && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.passportService}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-pcity" className={LABEL_CLASS}>
                            City *
                          </label>
                          <input
                            id="btb-pcity"
                            type="text"
                            value={passportCity}
                            onChange={(e) => {
                              setPassportCity(e.target.value);
                              clearError("passportCity");
                            }}
                            placeholder="e.g., Patna"
                            className={errors.passportCity ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.passportCity && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.passportCity}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="btb-pnotes" className={LABEL_CLASS}>
                          Additional Information
                        </label>
                        <textarea
                          id="btb-pnotes"
                          rows={3}
                          value={passportNotes}
                          onChange={(e) => setPassportNotes(e.target.value)}
                          placeholder="Urgency, existing passport details, preferred visit timing..."
                          className={INPUT_CLASS}
                        />
                      </div>
                    </>
                  )}

                  {/* D. HOTEL BOOKING FORM */}
                  {selectedService === "hotel-booking" && (
                    <>
                      <div>
                        <label htmlFor="btb-hloc" className={LABEL_CLASS}>
                          Destination / Hotel Location *
                        </label>
                        <input
                          id="btb-hloc"
                          type="text"
                          value={hotelLocation}
                          onChange={(e) => {
                            setHotelLocation(e.target.value);
                            clearError("hotelLocation");
                          }}
                          placeholder="e.g., Patna, Bodh Gaya, Delhi, Goa"
                          className={errors.hotelLocation ? ERROR_INPUT_CLASS : INPUT_CLASS}
                        />
                        {errors.hotelLocation && (
                          <p className="mt-1 text-[11px] text-red-600">{errors.hotelLocation}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="btb-checkin" className={LABEL_CLASS}>
                            Check-in Date *
                          </label>
                          <input
                            id="btb-checkin"
                            type="date"
                            value={checkInDate}
                            onChange={(e) => {
                              setCheckInDate(e.target.value);
                              clearError("checkInDate");
                            }}
                            className={errors.checkInDate ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.checkInDate && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.checkInDate}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-checkout" className={LABEL_CLASS}>
                            Check-out Date *
                          </label>
                          <input
                            id="btb-checkout"
                            type="date"
                            min={checkInDate}
                            value={checkOutDate}
                            onChange={(e) => {
                              setCheckOutDate(e.target.value);
                              clearError("checkOutDate");
                            }}
                            className={errors.checkOutDate ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.checkOutDate && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.checkOutDate}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="btb-guests" className={LABEL_CLASS}>
                            Number of Guests *
                          </label>
                          <input
                            id="btb-guests"
                            type="number"
                            min={1}
                            max={100}
                            value={hotelGuests}
                            onChange={(e) => {
                              setHotelGuests(e.target.value);
                              clearError("hotelGuests");
                            }}
                            className={errors.hotelGuests ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.hotelGuests && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.hotelGuests}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-rooms" className={LABEL_CLASS}>
                            Number of Rooms *
                          </label>
                          <input
                            id="btb-rooms"
                            type="number"
                            min={1}
                            max={50}
                            value={hotelRooms}
                            onChange={(e) => {
                              setHotelRooms(e.target.value);
                              clearError("hotelRooms");
                            }}
                            className={errors.hotelRooms ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.hotelRooms && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.hotelRooms}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="btb-hnotes" className={LABEL_CLASS}>
                          Additional Requirements
                        </label>
                        <textarea
                          id="btb-hnotes"
                          rows={2}
                          value={hotelNotes}
                          onChange={(e) => setHotelNotes(e.target.value)}
                          placeholder="Breakfast, budget preference, near station/airport..."
                          className={INPUT_CLASS}
                        />
                      </div>
                    </>
                  )}

                  {/* E. CAB BOOKING FORM */}
                  {selectedService === "cab-booking" && (
                    <>
                      {/* Selected Vehicle Preview */}
                      <div className="flex items-center gap-3.5 rounded-2xl bg-[#F4F7FA] p-2.5">
                        <img
                          src={selectedCar.image}
                          alt={selectedCar.name}
                          className="h-14 w-24 shrink-0 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-medium text-[#526071]">
                            {selectedCar.brand} · {selectedCar.seatingLabel} · {selectedCar.category}
                          </p>
                          <p className="truncate text-[14.5px] font-bold text-[#101722]">
                            {selectedCar.name}
                          </p>
                        </div>
                      </div>

                      {/* Trip Type Toggle */}
                      <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F4F7FA] p-1">
                        {(["One Way", "Round Trip"] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setTripType(type)}
                            className={`cursor-pointer rounded-lg py-2 text-[12.5px] font-semibold transition-all ${
                              tripType === type
                                ? "bg-white text-[#087FE5] shadow-sm"
                                : "text-[#526071] hover:text-[#101722]"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="btb-pickup" className={LABEL_CLASS}>
                            Pickup Location *
                          </label>
                          <input
                            id="btb-pickup"
                            type="text"
                            value={pickupLocation}
                            onChange={(e) => {
                              setPickupLocation(e.target.value);
                              clearError("pickupLocation");
                            }}
                            placeholder="e.g., Patna Airport"
                            className={errors.pickupLocation ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.pickupLocation && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.pickupLocation}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-drop" className={LABEL_CLASS}>
                            Drop Location *
                          </label>
                          <input
                            id="btb-drop"
                            type="text"
                            value={dropLocation}
                            onChange={(e) => {
                              setDropLocation(e.target.value);
                              clearError("dropLocation");
                            }}
                            placeholder="e.g., Bodh Gaya / Rajgir"
                            className={errors.dropLocation ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.dropLocation && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.dropLocation}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="btb-pdate" className={LABEL_CLASS}>
                            Pickup Date *
                          </label>
                          <input
                            id="btb-pdate"
                            type="date"
                            value={pickupDate}
                            onChange={(e) => {
                              setPickupDate(e.target.value);
                              clearError("pickupDate");
                            }}
                            className={errors.pickupDate ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.pickupDate && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.pickupDate}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="btb-ptime" className={LABEL_CLASS}>
                            Pickup Time *
                          </label>
                          <input
                            id="btb-ptime"
                            type="time"
                            value={pickupTime}
                            onChange={(e) => {
                              setPickupTime(e.target.value);
                              clearError("pickupTime");
                            }}
                            className={errors.pickupTime ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.pickupTime && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.pickupTime}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label htmlFor="btb-vehicle" className={LABEL_CLASS}>
                            Vehicle Selection *
                          </label>
                          <select
                            id="btb-vehicle"
                            value={selectedCarId}
                            onChange={(e) => setSelectedCarId(e.target.value)}
                            className={INPUT_CLASS}
                          >
                            {RENTAL_CARS.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.name} ({item.seatingLabel})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="btb-cpass" className={LABEL_CLASS}>
                            Number of Passengers *
                          </label>
                          <input
                            id="btb-cpass"
                            type="number"
                            min={1}
                            max={60}
                            value={cabPassengers}
                            onChange={(e) => {
                              setCabPassengers(e.target.value);
                              clearError("cabPassengers");
                            }}
                            className={errors.cabPassengers ? ERROR_INPUT_CLASS : INPUT_CLASS}
                          />
                          {errors.cabPassengers && (
                            <p className="mt-1 text-[11px] text-red-600">{errors.cabPassengers}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="btb-cnotes" className={LABEL_CLASS}>
                          Additional Requirements
                        </label>
                        <textarea
                          id="btb-cnotes"
                          rows={2}
                          value={cabNotes}
                          onChange={(e) => setCabNotes(e.target.value)}
                          placeholder="AC preference, luggage details, multiple stops, wedding booking..."
                          className={INPUT_CLASS}
                        />
                      </div>
                    </>
                  )}

                  {/* Desk Routing Summary & Submit Button */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-[#101722] px-5 py-4 text-white">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#00B9F2]">
                        {activeService.deskLabel} · WhatsApp
                      </p>
                      <p className="text-[18px] font-bold tabular-nums leading-tight">
                        +91 {displayPhone}
                      </p>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F5A000] px-5 py-2.5 text-[13px] font-bold text-[#101722] transition-colors hover:bg-[#e09200]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Submit Enquiry</span>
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
