"use client";

import { useState, type FormEvent } from "react";
import { PARTNER_VENUE_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

interface FormData {
  venueName: string;
  venueAddress: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  venueType: string;
  message: string;
}

const initial: FormData = {
  venueName: "",
  venueAddress: "",
  contactName: "",
  email: "",
  phone: "",
  city: "",
  venueType: PARTNER_VENUE_TYPES[0],
  message: "",
};

const inputClass =
  "w-full rounded-xl border border-evergreen/12 bg-white/90 px-4 py-3.5 text-charcoal shadow-sm outline-none transition-all placeholder:text-charcoal/35 focus:border-evergreen focus:ring-2 focus:ring-evergreen/15";

const labelClass = "mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-evergreen/80";

export function PartnerForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const field = (key: keyof FormData) => ({
    value: form[key],
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => setForm((prev) => ({ ...prev, [key]: e.target.value })),
  });

  if (submitted) {
    return (
      <div className="rounded-2xl border border-evergreen/10 bg-white/80 p-10 text-center shadow-[var(--shadow-premium)] backdrop-blur-md md:p-12">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-evergreen text-2xl text-ivory shadow-[0_8px_24px_-8px_rgba(4,42,43,0.4)]">
          ✓
        </div>
        <h2 className="font-serif text-2xl font-semibold text-evergreen md:text-3xl">
          Talebiniz alındı
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-charcoal/65">
          Bookie Partner ekibimiz başvurunuzu inceleyecek ve en kısa sürede sizinle
          iletişime geçecek.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial);
            setSubmitted(false);
          }}
          className="mt-8 text-sm font-semibold text-evergreen underline-offset-4 hover:underline"
        >
          Yeni başvuru gönder
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-evergreen/10 bg-white/75 p-6 shadow-[var(--shadow-premium)] backdrop-blur-md md:p-9"
    >
      <div className="mb-6 border-b border-evergreen/10 pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-gold">
          Mekan bilgileri
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className={labelClass}>Mekan adı *</span>
          <input
            required
            type="text"
            className={inputClass}
            placeholder="Örn. Çubuklu 29"
            {...field("venueName")}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>Restoran adresi *</span>
          <input
            required
            type="text"
            className={inputClass}
            placeholder="Mahalle, cadde, no — tam adres"
            {...field("venueAddress")}
          />
        </label>

        <label className="block">
          <span className={labelClass}>Yetkili adı *</span>
          <input required type="text" className={inputClass} {...field("contactName")} />
        </label>

        <label className="block">
          <span className={labelClass}>Mekan türü *</span>
          <select required className={inputClass} {...field("venueType")}>
            {PARTNER_VENUE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className={labelClass}>E-posta *</span>
          <input required type="email" className={inputClass} {...field("email")} />
        </label>

        <label className="block">
          <span className={labelClass}>Telefon *</span>
          <input
            required
            type="tel"
            className={inputClass}
            placeholder="+90 5XX XXX XX XX"
            {...field("phone")}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>Şehir / bölge *</span>
          <input
            required
            type="text"
            className={inputClass}
            placeholder="İstanbul · Bebek"
            {...field("city")}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>Ek not</span>
          <textarea
            rows={4}
            className={`${inputClass} resize-none`}
            placeholder="Kapasite, konsept veya özel talepleriniz..."
            {...field("message")}
          />
        </label>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-evergreen/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-charcoal/50">
          Başvurunuz incelemeye alınır. Panel ve ödeme entegrasyonu süreç içinde
          planlanır.
        </p>
        <Button type="submit" variant="evergreen" className="shrink-0 sm:min-w-[180px]">
          Talep gönder
        </Button>
      </div>
    </form>
  );
}
