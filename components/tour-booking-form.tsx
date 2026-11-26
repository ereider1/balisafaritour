"use client";

import type { FormEvent } from "react";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { trackWhatsAppClick } from "@/lib/whatsapp-tracking";

type TourBookingFormProps = {
  tourName: string;
  tourSlug: string;
};

const labelClass =
  "text-[10px] font-bold uppercase tracking-[.18em] text-black/55";
const inputClass =
  "mt-2 w-full border-b border-black/20 bg-transparent px-0 py-3 text-sm text-[#20241f] outline-none transition placeholder:text-black/35 focus:border-[#425f32]";

export default function TourBookingForm({
  tourName,
  tourSlug,
}: TourBookingFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const message = [
      `Hi Bobby, I'd like to book the ${tourName} tour.`,
      "",
      `Name: ${String(formData.get("name"))}`,
      `Booking date: ${String(formData.get("date"))}`,
      `Address: ${String(formData.get("address"))}`,
      `Tour package: ${tourName}`,
      `Number of people: ${String(formData.get("people"))}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    trackWhatsAppClick(`tour_booking_form_${tourSlug}`);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 shadow-[0_14px_40px_rgb(30_42_25/0.1)] sm:p-7"
    >
      <h2 className="-mx-6 -mt-6 mb-6 bg-[#263b27] px-6 py-4 text-white sm:-mx-7 sm:-mt-7">
        <span className="block text-[10px] font-bold uppercase tracking-[.2em] text-[#b6cd72]">
          Plan with Bali Safari Tour
        </span>
        <span className="mt-1 block font-[family-name:var(--font-display)] text-2xl font-black uppercase leading-tight tracking-tight">
          Booking Form
        </span>
      </h2>
      <div className="space-y-4">
        <label className="block">
          <span className={labelClass}>Name *</span>
          <input
            className={inputClass}
            name="name"
            type="text"
            autoComplete="name"
            required
          />
        </label>
        <label className="block">
          <span className={labelClass}>Booking Date *</span>
          <input className={inputClass} name="date" type="date" required />
        </label>
        <label className="block">
          <span className={labelClass}>Address *</span>
          <input
            className={inputClass}
            name="address"
            type="text"
            autoComplete="street-address"
            placeholder="Pickup address or area"
            required
          />
        </label>
        <label className="block">
          <span className={labelClass}>Tour Package</span>
          <input
            className={`${inputClass} truncate border-0 bg-[#f4f3ee] px-3`}
            name="tour"
            type="text"
            value={tourName}
            readOnly
          />
        </label>
        <label className="block">
          <span className={labelClass}>Number of People *</span>
          <input
            className={inputClass}
            name="people"
            type="number"
            min="1"
            inputMode="numeric"
            required
          />
        </label>
      </div>
      <button
        type="submit"
        className="btn-primary mt-6 w-full bg-[#79924f]"
      >
        Book Now
      </button>
      <p className="mt-3 text-center text-xs leading-5 text-black/45">
        WhatsApp opens with your booking details ready to send.
      </p>
    </form>
  );
}
