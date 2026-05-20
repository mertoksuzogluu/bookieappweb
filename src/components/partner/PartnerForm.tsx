"use client";

import { useState, type FormEvent } from "react";
import { PARTNER_VENUE_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";

interface FormData {
  venueName: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  venueType: string;
  message: string;
}

const initial: FormData = {
  venueName: "",
  contactName: "",
  email: "",
  phone: "",
  city: "",
  venueType: PARTNER_VENUE_TYPES[0],
  message: "",
};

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
      <div className="rounded-2xl border border-evergreen/15 bg-ivory p-10 text-center shadow-[var(--shadow-premium)]">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-evergreen text-ivory">
          ✓
        </div>
        <h2 className="font-serif text-2xl font-semibold text-evergreen">
          Talebiniz alındı
        </h2>
        <p className="mt-3 text-sm text-charcoal/65">
          Ekibimiz en kısa sürede sizinle iletişime geçecek.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(initial);
            setSubmitted(false);
          }}
          className="mt-6 text-sm font-medium text-evergreen underline-offset-4 hover:underline"
        >
          Yeni başvuru
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-evergreen/12 bg-ivory p-6 shadow-[var(--shadow-premium)] md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-evergreen">
            Mekan adı *
          </span>
          <input
            required
            type="text"
            className="w-full rounded-lg border border-evergreen/15 bg-ivory px-4 py-3 text-charcoal outline-none transition-colors focus:border-evergreen"
            placeholder="Örn. Sortie Boğaz"
            {...field("venueName")}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-evergreen">
            Yetkili adı *
          </span>
          <input
            required
            type="text"
            className="w-full rounded-lg border border-evergreen/15 bg-ivory px-4 py-3 text-charcoal outline-none focus:border-evergreen"
            {...field("contactName")}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-evergreen">
            Mekan türü *
          </span>
          <select
            required
            className="w-full rounded-lg border border-evergreen/15 bg-ivory px-4 py-3 text-charcoal outline-none focus:border-evergreen"
            {...field("venueType")}
          >
            {PARTNER_VENUE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-evergreen">
            E-posta *
          </span>
          <input
            required
            type="email"
            className="w-full rounded-lg border border-evergreen/15 bg-ivory px-4 py-3 text-charcoal outline-none focus:border-evergreen"
            {...field("email")}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-evergreen">
            Telefon *
          </span>
          <input
            required
            type="tel"
            className="w-full rounded-lg border border-evergreen/15 bg-ivory px-4 py-3 text-charcoal outline-none focus:border-evergreen"
            placeholder="+90"
            {...field("phone")}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-evergreen">
            Şehir / bölge *
          </span>
          <input
            required
            type="text"
            className="w-full rounded-lg border border-evergreen/15 bg-ivory px-4 py-3 text-charcoal outline-none focus:border-evergreen"
            placeholder="İstanbul"
            {...field("city")}
          />
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-medium text-evergreen">
            Ek not
          </span>
          <textarea
            rows={4}
            className="w-full resize-none rounded-lg border border-evergreen/15 bg-ivory px-4 py-3 text-charcoal outline-none focus:border-evergreen"
            placeholder="Mekanınız hakkında kısa bilgi..."
            {...field("message")}
          />
        </label>
      </div>

      <p className="mt-4 text-xs text-charcoal/50">
        Başvurunuz incelemeye alınır. Ödeme entegrasyonu ve panel erişimi ayrıca
        planlanır.
      </p>

      <Button type="submit" variant="evergreen" className="mt-6 w-full sm:w-auto">
        Talep gönder
      </Button>
    </form>
  );
}
