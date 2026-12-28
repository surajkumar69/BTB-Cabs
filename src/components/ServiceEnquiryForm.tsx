"use client";

import React, { useMemo, useState } from "react";
import { Check, CheckCircle2, Copy, Mail, MessageCircle } from "lucide-react";
import { RENTAL_CARS } from "@/data/cars";
import { buildWhatsAppUrl, BUSINESS_INFO } from "@/data/site";

export type ServiceFormType =
  | "flight-booking"
  | "hotel-booking"
  | "tour-packages"
  | "cab-booking"
  | "passport-assistance";

interface ServiceEnquiryFormProps {
  service: ServiceFormType;
  defaultDestination?: string;
  defaultVehicleId?: string;
  packageName?: string;
  compact?: boolean;
}

const INPUT_CLASS =
  "w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-[14px] text-[#101722] placeholder:text-[#7C8999] outline-none transition-colors focus:border-[#087FE5] focus:ring-2 focus:ring-[#087FE5]/15";
const ERROR_CLASS =
  "w-full rounded-xl border border-red-500 bg-white px-3.5 py-2.5 text-[14px] text-[#101722] placeholder:text-[#7C8999] outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/15";
const LABEL_CLASS = "mb-1.5 block text-[12.5px] font-semibold text-[#101722]";

function addDaysISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

const FLIGHT_CLASSES = [
  "Economy",
  "Premium Economy",
  "Business",
  "First Class",
];

const HOTEL_PREFERENCES = [
  "Budget / Standard",
  "3-Star Hotel",
  "4-Star Hotel",
  "5-Star / Luxury Resort",
  "Family / Heritage Stay",
];

const PASSPORT_SERVICES = [
  "New Passport Application Assistance",
  "Passport Renewal Assistance",
  "Re-issue (Expired / Damaged / Lost)",
  "Document Guidance & Checklist",
  "Police Clearance Certificate (PCC) Guidance",
];

export function ServiceEnquiryForm({
  service,
  defaultDestination = "",
  defaultVehicleId,
  packageName,
  compact = false,
}: ServiceEnquiryFormProps) {
  // Common fields
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");

  // Flight fields
  const [fromCity, setFromCity] = useState("Patna");
  const [toCity, setToCity] = useState(defaultDestination);
  const [departureDate, setDepartureDate] = useState(() => addDaysISO(2));
  const [returnDate, setReturnDate] = useState("");
  const [passengerCount, setPassengerCount] = useState("1");
  const [travelClass, setTravelClass] = useState(FLIGHT_CLASSES[0]);

  // Hotel fields
  const [hotelDest, setHotelDest] = useState(defaultDestination);
  const [checkIn, setCheckIn] = useState(() => addDaysISO(2));
  const [checkOut, setCheckOut] = useState(() => addDaysISO(4));
  const [guests, setGuests] = useState("2");
  const [rooms, setRooms] = useState("1");
  const [hotelPref, setHotelPref] = useState(HOTEL_PREFERENCES[1]);

  // Tour package fields
  const [tourDest, setTourDest] = useState(defaultDestination);
  const [tourDate, setTourDate] = useState(() => addDaysISO(7));
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [days, setDays] = useState("5");

  // Cab fields
  const [pickup, setPickup] = useState("Patna");
  const [drop, setDrop] = useState(defaultDestination);
  const [cabTravelDate, setCabTravelDate] = useState(() => addDaysISO(1));
  const [cabReturnDate, setCabReturnDate] = useState("");
  const [vehicleId, setVehicleId] = useState(
    defaultVehicleId ?? RENTAL_CARS[0].id
  );
  const [cabPassengers, setCabPassengers] = useState("4");

  // Passport fields
  const [passportService, setPassportService] = useState(PASSPORT_SERVICES[0]);
  const [passportCity, setPassportCity] = useState("Patna");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const isCab = service === "cab-booking";
  const targetWhatsapp = isCab
    ? BUSINESS_INFO.cabWhatsapp
    : BUSINESS_INFO.flightTourWhatsapp;
  const targetPhone = isCab
    ? BUSINESS_INFO.cabPhone
    : BUSINESS_INFO.flightTourPhone;

  const selectedVehicle = useMemo(
    () => RENTAL_CARS.find((c) => c.id === vehicleId) ?? RENTAL_CARS[0],
    [vehicleId]
  );

  const titleLabel =
    service === "flight-booking"
      ? "Flight Booking"
      : service === "hotel-booking"
      ? "Hotel Booking"
      : service === "tour-packages"
      ? packageName || "Tour Package"
      : service === "cab-booking"
      ? "BTB Cabs Booking"
      : "Passport Assistance";

  const summary = useMemo(() => {
    const items: { label: string; value: string }[] = [
      { label: "Service", value: titleLabel },
      { label: "Name", value: name.trim() },
      { label: "Mobile Number", value: mobile.trim() },
    ];
    if (email.trim()) items.push({ label: "Email", value: email.trim() });

    if (service === "flight-booking") {
      items.push(
        { label: "From", value: fromCity.trim() },
        { label: "To", value: toCity.trim() },
        { label: "Departure Date", value: departureDate },
        ...(returnDate ? [{ label: "Return Date", value: returnDate }] : []),
        { label: "Passengers", value: passengerCount },
        { label: "Travel Class", value: travelClass }
      );
    } else if (service === "hotel-booking") {
      items.push(
        { label: "Destination", value: hotelDest.trim() },
        { label: "Check-in Date", value: checkIn },
        { label: "Check-out Date", value: checkOut },
        { label: "Guests", value: guests },
        { label: "Rooms", value: rooms },
        { label: "Hotel Preference", value: hotelPref }
      );
    } else if (service === "tour-packages") {
      items.push(
        { label: "Destination", value: tourDest.trim() || packageName || "" },
        { label: "Travel Date", value: tourDate },
        { label: "Adults", value: adults },
        { label: "Children", value: children || "0" },
        { label: "Number of Days", value: days }
      );
    } else if (service === "cab-booking") {
      items.push(
        { label: "Pickup Location", value: pickup.trim() },
        { label: "Drop Location", value: drop.trim() },
        { label: "Travel Date", value: cabTravelDate },
        ...(cabReturnDate
          ? [{ label: "Return Date", value: cabReturnDate }]
          : []),
        { label: "Vehicle", value: selectedVehicle.name },
        { label: "Number of Passengers", value: cabPassengers }
      );
    } else {
      items.push(
        { label: "Assistance Required", value: passportService },
        { label: "City", value: passportCity.trim() }
      );
    }

    if (notes.trim()) {
      items.push({ label: "Additional Requirements", value: notes.trim() });
    }
    return items;
  }, [
    adults,
    cabPassengers,
    cabReturnDate,
    cabTravelDate,
    checkIn,
    checkOut,
    children,
    days,
    departureDate,
    drop,
    email,
    fromCity,
    guests,
    hotelDest,
    hotelPref,
    mobile,
    name,
    notes,
    packageName,
    passengerCount,
    passportCity,
    passportService,
    pickup,
    returnDate,
    rooms,
    selectedVehicle.name,
    service,
    titleLabel,
    toCity,
    tourDate,
    tourDest,
    travelClass,
  ]);

  const messageText = useMemo(() => {
    const brand = isCab ? "BTB Cabs (BIG TRAVEL BAZAR)" : BUSINESS_INFO.name;
    const rows = summary.map((r) => `${r.label}: ${r.value}`).join("\n");
    return `Hello ${brand}, I would like to enquire:\n\n${rows}`;
  }, [isCab, summary]);

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(targetWhatsapp, messageText),
    [targetWhatsapp, messageText]
  );

  const mailtoUrl = useMemo(
    () =>
      `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
        `${titleLabel} Enquiry - ${name.trim()}`
      )}&body=${encodeURIComponent(messageText)}`,
    [messageText, name, titleLabel]
  );

  const clearErr = (k: string) => {
    if (errors[k]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[k];
        return copy;
      });
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Please enter your name.";
    if (mobile.replace(/\D/g, "").length < 10)
      e.mobile = "Please enter a valid 10-digit mobile number.";
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = "Please enter a valid email address.";

    if (service === "flight-booking") {
      if (!fromCity.trim()) e.fromCity = "Required.";
      if (!toCity.trim()) e.toCity = "Required.";
      if (!departureDate) e.departureDate = "Required.";
      if (returnDate && returnDate < departureDate)
        e.returnDate = "Return date must be on or after departure.";
    } else if (service === "hotel-booking") {
      if (!hotelDest.trim()) e.hotelDest = "Required.";
      if (!checkIn) e.checkIn = "Required.";
      if (!checkOut || checkOut <= checkIn)
        e.checkOut = "Check-out must be after check-in.";
    } else if (service === "tour-packages") {
      if (!tourDest.trim() && !packageName) e.tourDest = "Required.";
      if (!tourDate) e.tourDate = "Required.";
    } else if (service === "cab-booking") {
      if (!pickup.trim()) e.pickup = "Required.";
      if (!drop.trim()) e.drop = "Required.";
      if (!cabTravelDate) e.cabTravelDate = "Required.";
      if (cabReturnDate && cabReturnDate < cabTravelDate)
        e.cabReturnDate = "Return date cannot precede travel date.";
    } else {
      if (!passportCity.trim()) e.passportCity = "Required.";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F7FA] p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#087FE5]/15 text-[#087FE5]">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div>
            <h3 className="text-[19px] font-bold text-[#101722]">
              Enquiry Prepared for WhatsApp
            </h3>
            <p className="mt-1 text-[13.5px] leading-[1.6] text-[#526071]">
              Your <strong>{titleLabel}</strong> enquiry has been opened for
              WhatsApp{" "}
              <strong className="text-[#087FE5] tabular-nums">
                {targetPhone}
              </strong>
              . Tap <strong>Send</strong> inside WhatsApp to deliver your request.
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-1.5 rounded-xl border border-[#E2E8F0] bg-white p-4 text-[13px]">
          {summary.map((item) => (
            <div
              key={item.label}
              className="flex items-start justify-between gap-4 border-b border-[#F4F7FA] pb-1.5 last:border-b-0 last:pb-0"
            >
              <span className="text-[#526071]">{item.label}</span>
              <span className="text-right font-semibold text-[#101722]">
                {item.value}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F5A000] px-5 py-2.5 text-[13px] font-bold text-[#101722] hover:bg-[#ffb21a]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Open WhatsApp ({targetPhone})</span>
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 rounded-xl bg-[#087FE5] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#066cc2]"
          >
            <Mail className="h-4 w-4" />
            <span>Send via Email</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#101722] hover:bg-[#F4F7FA]"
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
            onClick={() => setSubmitted(false)}
            className="cursor-pointer rounded-xl px-4 py-2.5 text-[13px] font-semibold text-[#526071] hover:text-[#101722]"
          >
            Edit Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`space-y-4 ${compact ? "" : "rounded-2xl border border-[#E2E8F0] bg-white p-6 md:p-7 shadow-[0_14px_40px_-24px_rgba(16,23,34,0.18)]"}`}
    >
      {/* Flight Booking Fields */}
      {service === "flight-booking" && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>From *</label>
              <input
                type="text"
                value={fromCity}
                onChange={(e) => {
                  setFromCity(e.target.value);
                  clearErr("fromCity");
                }}
                placeholder="e.g., Patna (PAT)"
                className={errors.fromCity ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.fromCity && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.fromCity}</p>
              )}
            </div>
            <div>
              <label className={LABEL_CLASS}>To *</label>
              <input
                type="text"
                value={toCity}
                onChange={(e) => {
                  setToCity(e.target.value);
                  clearErr("toCity");
                }}
                placeholder="e.g., Delhi (DEL) / Dubai (DXB)"
                className={errors.toCity ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.toCity && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.toCity}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Departure Date *</label>
              <input
                type="date"
                value={departureDate}
                onChange={(e) => {
                  setDepartureDate(e.target.value);
                  clearErr("departureDate");
                }}
                className={errors.departureDate ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.departureDate && (
                <p className="mt-1 text-[11.5px] text-red-600">
                  {errors.departureDate}
                </p>
              )}
            </div>
            <div>
              <label className={LABEL_CLASS}>Return Date (Optional)</label>
              <input
                type="date"
                min={departureDate}
                value={returnDate}
                onChange={(e) => {
                  setReturnDate(e.target.value);
                  clearErr("returnDate");
                }}
                className={errors.returnDate ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.returnDate && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.returnDate}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Passenger Count *</label>
              <input
                type="number"
                min={1}
                max={50}
                value={passengerCount}
                onChange={(e) => setPassengerCount(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Travel Class *</label>
              <select
                value={travelClass}
                onChange={(e) => setTravelClass(e.target.value)}
                className={INPUT_CLASS}
              >
                {FLIGHT_CLASSES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </>
      )}

      {/* Hotel Booking Fields */}
      {service === "hotel-booking" && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Destination *</label>
              <input
                type="text"
                value={hotelDest}
                onChange={(e) => {
                  setHotelDest(e.target.value);
                  clearErr("hotelDest");
                }}
                placeholder="e.g., Goa, Patna, Dubai"
                className={errors.hotelDest ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.hotelDest && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.hotelDest}</p>
              )}
            </div>
            <div>
              <label className={LABEL_CLASS}>Hotel Preference</label>
              <select
                value={hotelPref}
                onChange={(e) => setHotelPref(e.target.value)}
                className={INPUT_CLASS}
              >
                {HOTEL_PREFERENCES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Check-in Date *</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => {
                  setCheckIn(e.target.value);
                  clearErr("checkIn");
                }}
                className={errors.checkIn ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.checkIn && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.checkIn}</p>
              )}
            </div>
            <div>
              <label className={LABEL_CLASS}>Check-out Date *</label>
              <input
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => {
                  setCheckOut(e.target.value);
                  clearErr("checkOut");
                }}
                className={errors.checkOut ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.checkOut && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.checkOut}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Number of Guests *</label>
              <input
                type="number"
                min={1}
                max={100}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Number of Rooms *</label>
              <input
                type="number"
                min={1}
                max={50}
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </>
      )}

      {/* Tour Packages Fields */}
      {service === "tour-packages" && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Destination *</label>
              <input
                type="text"
                value={tourDest}
                onChange={(e) => {
                  setTourDest(e.target.value);
                  clearErr("tourDest");
                }}
                placeholder="e.g., Kashmir, Goa, Dubai"
                className={errors.tourDest ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.tourDest && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.tourDest}</p>
              )}
            </div>
            <div>
              <label className={LABEL_CLASS}>Preferred Travel Date *</label>
              <input
                type="date"
                value={tourDate}
                onChange={(e) => {
                  setTourDate(e.target.value);
                  clearErr("tourDate");
                }}
                className={errors.tourDate ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.tourDate && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.tourDate}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className={LABEL_CLASS}>Adults</label>
              <input
                type="number"
                min={1}
                max={100}
                value={adults}
                onChange={(e) => setAdults(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Children</label>
              <input
                type="number"
                min={0}
                max={50}
                value={children}
                onChange={(e) => setChildren(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label className={LABEL_CLASS}>Days</label>
              <input
                type="number"
                min={1}
                max={60}
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </>
      )}

      {/* Cab Booking Fields */}
      {service === "cab-booking" && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Pickup Location *</label>
              <input
                type="text"
                value={pickup}
                onChange={(e) => {
                  setPickup(e.target.value);
                  clearErr("pickup");
                }}
                placeholder="e.g., Patna Airport / Railway Station"
                className={errors.pickup ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.pickup && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.pickup}</p>
              )}
            </div>
            <div>
              <label className={LABEL_CLASS}>Drop Location *</label>
              <input
                type="text"
                value={drop}
                onChange={(e) => {
                  setDrop(e.target.value);
                  clearErr("drop");
                }}
                placeholder="e.g., Bodh Gaya / Rajgir / Outstation"
                className={errors.drop ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.drop && (
                <p className="mt-1 text-[11.5px] text-red-600">{errors.drop}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Travel Date *</label>
              <input
                type="date"
                value={cabTravelDate}
                onChange={(e) => {
                  setCabTravelDate(e.target.value);
                  clearErr("cabTravelDate");
                }}
                className={errors.cabTravelDate ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.cabTravelDate && (
                <p className="mt-1 text-[11.5px] text-red-600">
                  {errors.cabTravelDate}
                </p>
              )}
            </div>
            <div>
              <label className={LABEL_CLASS}>Return Date (Optional)</label>
              <input
                type="date"
                min={cabTravelDate}
                value={cabReturnDate}
                onChange={(e) => {
                  setCabReturnDate(e.target.value);
                  clearErr("cabReturnDate");
                }}
                className={errors.cabReturnDate ? ERROR_CLASS : INPUT_CLASS}
              />
              {errors.cabReturnDate && (
                <p className="mt-1 text-[11.5px] text-red-600">
                  {errors.cabReturnDate}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Vehicle Selection *</label>
              <select
                value={vehicleId}
                onChange={(e) => setVehicleId(e.target.value)}
                className={INPUT_CLASS}
              >
                {RENTAL_CARS.map((car) => (
                  <option key={car.id} value={car.id}>
                    {car.name} ({car.seatingLabel})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS}>Number of Passengers *</label>
              <input
                type="number"
                min={1}
                max={60}
                value={cabPassengers}
                onChange={(e) => setCabPassengers(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>
          </div>
        </>
      )}

      {/* Passport Assistance Fields */}
      {service === "passport-assistance" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL_CLASS}>Service Required *</label>
            <select
              value={passportService}
              onChange={(e) => setPassportService(e.target.value)}
              className={INPUT_CLASS}
            >
              {PASSPORT_SERVICES.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL_CLASS}>City *</label>
            <input
              type="text"
              value={passportCity}
              onChange={(e) => {
                setPassportCity(e.target.value);
                clearErr("passportCity");
              }}
              placeholder="e.g., Patna"
              className={errors.passportCity ? ERROR_CLASS : INPUT_CLASS}
            />
            {errors.passportCity && (
              <p className="mt-1 text-[11.5px] text-red-600">{errors.passportCity}</p>
            )}
          </div>
        </div>
      )}

      {/* Contact Fields */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL_CLASS}>Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearErr("name");
            }}
            placeholder="Your full name"
            className={errors.name ? ERROR_CLASS : INPUT_CLASS}
          />
          {errors.name && (
            <p className="mt-1 text-[11.5px] text-red-600">{errors.name}</p>
          )}
        </div>
        <div>
          <label className={LABEL_CLASS}>Mobile Number *</label>
          <input
            type="tel"
            value={mobile}
            onChange={(e) => {
              setMobile(e.target.value);
              clearErr("mobile");
            }}
            placeholder="10-digit mobile number"
            className={errors.mobile ? ERROR_CLASS : INPUT_CLASS}
          />
          {errors.mobile && (
            <p className="mt-1 text-[11.5px] text-red-600">{errors.mobile}</p>
          )}
        </div>
      </div>

      <div>
        <label className={LABEL_CLASS}>Email Address (Optional)</label>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            clearErr("email");
          }}
          placeholder="you@example.com"
          className={errors.email ? ERROR_CLASS : INPUT_CLASS}
        />
        {errors.email && (
          <p className="mt-1 text-[11.5px] text-red-600">{errors.email}</p>
        )}
      </div>

      <div>
        <label className={LABEL_CLASS}>Additional Requirements</label>
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share any preferred timings, budget notes, or special requests..."
          className={INPUT_CLASS}
        />
      </div>

      <div className="flex flex-col gap-3 rounded-2xl bg-[#101722] px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00B9F2]">
            {isCab ? "BTB Cabs WhatsApp Desk" : "Flight & Tour WhatsApp Desk"}
          </p>
          <p className="text-[18px] font-bold tabular-nums">{targetPhone}</p>
        </div>
        <button
          type="submit"
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F5A000] px-6 py-3 text-[13.5px] font-bold text-[#101722] transition-colors hover:bg-[#ffb21a]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Send on WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
