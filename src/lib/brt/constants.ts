"use client";

import {
  Building2,
  CalendarCheck,
  ChartColumn,
  HeartPulse,
  Hotel,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  Presentation,
  Repeat,
  Sparkles,
  Smartphone,
  Users,
} from "lucide-react";

export const BRT = {
  name: "Bookie Digital Technologies",
  shortName: "BDT",
  tagline: "Reservation • Appointment • CRM Systems",
  email: "hello@bookiereservation.com",
} as const;

export const NAV_LINKS = [
  { label: "Çözümler", href: "#cozumler" },
  { label: "Mimari", href: "#mimari" },
  { label: "Bookie", href: "#bookie" },
  { label: "Otel", href: "#otel" },
  { label: "Klinik Randevu", href: "#klinik" },
  { label: "İletişim", href: "#iletisim" },
] as const;

export const FOOTER_LINKS = [
  { label: "Çözümler", href: "#cozumler" },
  { label: "Bookie", href: "#bookie" },
  { label: "Otel Uygulamaları", href: "#otel" },
  { label: "Clinic Appointment Platform", href: "#klinik" },
  { label: "İletişim", href: "#iletisim" },
] as const;

export const HERO_BADGES = [
  "Otel Uygulamaları",
  "Bookie Rezervasyon",
  "Klinik Randevu",
  "CRM Altyapısı",
] as const;

export type SolutionId = "hotel" | "bookie" | "clinic";

/** Bookie app web brand palette (bookieappweb) */
export const BOOKIE_PALETTE = {
  ivory: "#faf9f1",
  ivoryMuted: "#f1f0cc",
  evergreen: "#042a2b",
  evergreenMid: "#0d4a4c",
  evergreenLight: "#156b6e",
  evergreenTint: "#e8f0f0",
  charcoal: "#1b1b1b",
  gold: "#c8a45d",
  goldSoft: "#d4bc82",
  mahogany: "#a71d17",
  mahoganyHover: "#8f1813",
} as const;

export const ACCENTS = {
  hotel: {
    primary: BOOKIE_PALETTE.gold,
    muted: "rgb(200 164 93 / 0.14)",
    border: "rgb(200 164 93 / 0.28)",
  },
  bookie: {
    primary: BOOKIE_PALETTE.mahogany,
    muted: "rgb(167 29 23 / 0.14)",
    border: "rgb(167 29 23 / 0.28)",
  },
  clinic: {
    primary: BOOKIE_PALETTE.evergreenLight,
    muted: "rgb(21 107 110 / 0.14)",
    border: "rgb(21 107 110 / 0.28)",
  },
  tech: {
    primary: BOOKIE_PALETTE.evergreenLight,
    muted: "rgb(21 107 110 / 0.12)",
    border: "rgb(21 107 110 / 0.22)",
  },
} as const;

export const PRODUCT_STRIP = [
  {
    id: "hotel" as SolutionId,
    title: "Otel Guest App & CRM",
    description:
      "Markaya özel misafir uygulaması, CRM ve yönetim paneli — otel operasyonu tek ekosistemde.",
    accent: ACCENTS.hotel,
    icon: Hotel,
    tag: "Guest Experience",
  },
  {
    id: "bookie" as SolutionId,
    title: "Bookie Social Reservation",
    description:
      "Restoran, beach club, bar ve lounge işletmeleri için sosyal mekan rezervasyon ekosistemi.",
    accent: ACCENTS.bookie,
    icon: Sparkles,
    tag: "Social Venues",
  },
  {
    id: "clinic" as SolutionId,
    title: "Clinic Appointment Platform",
    description:
      "Klinikler ve sağlık işletmeleri için merkezi randevu ve hasta yönetim platformu.",
    accent: ACCENTS.clinic,
    icon: HeartPulse,
    tag: "Healthcare",
  },
];

export const SOLUTIONS = [
  {
    id: "hotel" as SolutionId,
    anchor: "otel",
    systemTag: "Guest CRM · Admin Panel",
    title: "Oteller İçin Özel Uygulama ve CRM",
    description:
      "Oteller için her markanın kendi kimliğine uygun mobil uygulama, misafir CRM sistemi ve yönetim paneli geliştiriyoruz. Misafir deneyimi, otel içi hizmet rezervasyonları, kampanyalar ve tekrar müşteri süreçleri tek altyapıda toplanır.",
    features: [
      "Markaya özel mobil uygulama",
      "Misafir CRM sistemi",
      "Spa, restoran ve aktivite rezervasyonları",
      "Push bildirimleri",
      "Sadakat ve kampanya yönetimi",
      "Yönetim paneli",
    ],
    images: [
      { src: "/images/hotel-app-demo-1.png", label: "hotel-app-demo-1.png" },
      { src: "/images/hotel-crm-demo-1.png", label: "hotel-crm-demo-1.png" },
    ],
    panelImage: { src: "/images/hotel-panel-demo-1.png", label: "hotel-panel-demo-1.png" },
    accent: ACCENTS.hotel,
    icon: Hotel,
  },
  {
    id: "bookie" as SolutionId,
    anchor: "bookie",
    systemTag: "Reservation Engine · Venue CRM",
    title: "Bookie — Sosyal Mekan Rezervasyon Ekosistemi",
    description:
      "Bookie; restoran, beach club, bar, lounge ve gece kulübü işletmeleri için geliştirdiğimiz sosyal mekan rezervasyon ekosistemidir. Kullanıcılar mekanları keşfeder, tarih ve saat seçer, masa veya loca rezervasyonu oluşturur. İşletmeler tüm rezervasyonlarını, doluluklarını ve müşteri kayıtlarını panelden yönetir.",
    features: [
      "Mekan keşfi",
      "Masa / loca rezervasyonu",
      "Tarih ve saat seçimi",
      "İşletme paneli",
      "Doluluk ve kapasite yönetimi",
      "Müşteri CRM kayıtları",
    ],
    images: [
      { src: "/images/bookie-demo-1.png", label: "bookie-demo-1.png" },
      { src: "/images/bookie-demo-2.png", label: "bookie-demo-2.png" },
    ],
    panelImage: { src: "/images/bookie-panel-demo-1.png", label: "bookie-panel-demo-1.png" },
    accent: ACCENTS.bookie,
    icon: Sparkles,
  },
  {
    id: "clinic" as SolutionId,
    anchor: "klinik",
    systemTag: "Clinic Appointment · Clinic Panel",
    title: "Clinic Appointment Platform",
    description:
      "Klinikler ve sağlık işletmeleri için Bookie'den bağımsız merkezi bir randevu platformu geliştiriyoruz. Hastalar klinik keşfedebilir, müsaitlik görebilir ve online randevu oluşturabilir. Klinikler ise takvimlerini, randevu akışlarını ve hasta iletişim süreçlerini panel üzerinden yönetir.",
    features: [
      "Klinik profilleri",
      "Online randevu alma",
      "Takvim ve müsaitlik yönetimi",
      "Hasta bilgilendirme",
      "Randevu hatırlatmaları",
      "Klinik yönetim paneli",
    ],
    images: [],
    panelImage: { src: "", label: "" },
    accent: ACCENTS.clinic,
    icon: HeartPulse,
  },
];

export const ARCHITECTURE_MODULES = [
  { id: "reservation", label: "Reservation Engine", x: 0 },
  { id: "appointment", label: "Appointment Logic", x: 0 },
  { id: "crm", label: "CRM Layer", x: 0 },
  { id: "notify", label: "Notification System", x: 0 },
  { id: "admin", label: "Admin Panel", x: 0 },
  { id: "analytics", label: "Analytics", x: 0 },
] as const;

export const ARCHITECTURE_PRODUCTS = [
  { id: "hotel" as SolutionId, label: "Hotel Guest App", accent: ACCENTS.hotel },
  { id: "bookie" as SolutionId, label: "Bookie Social Reservation", accent: ACCENTS.bookie },
  { id: "clinic" as SolutionId, label: "Clinic Appointment Platform", accent: ACCENTS.clinic },
];

export const MODULE_TO_PRODUCTS: Record<string, SolutionId[]> = {
  reservation: ["hotel", "bookie"],
  appointment: ["clinic", "bookie"],
  crm: ["hotel", "bookie", "clinic"],
  notify: ["hotel", "bookie", "clinic"],
  admin: ["hotel", "bookie", "clinic"],
  analytics: ["hotel", "clinic"],
};

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Operasyon Analizi",
    description:
      "İşletmenin rezervasyon, randevu ve müşteri kabul süreçlerini analiz ederiz.",
    icon: Building2,
  },
  {
    step: "02",
    title: "Ürün Modeli",
    description:
      "Sektöre göre özel uygulama, merkezi platform veya CRM yapısını belirleriz.",
    icon: Layers,
  },
  {
    step: "03",
    title: "Tasarım ve Geliştirme",
    description:
      "Mobil uygulama, web panel ve yönetim ekranlarını geliştiririz.",
    icon: Smartphone,
  },
  {
    step: "04",
    title: "Yayınlama ve Geliştirme",
    description:
      "Ürünü yayına alır, kullanıcı davranışları ve müşteri verileriyle geliştirmeye devam ederiz.",
    icon: Users,
  },
];

export const WHY_US_CARDS = [
  {
    title: "Rezervasyon süreçlerinde uzmanlık",
    description:
      "Rezervasyon motoru, doluluk yönetimi ve operasyon akışlarında derin deneyim.",
    span: "lg:col-span-2",
    icon: CalendarCheck,
    accent: ACCENTS.tech.primary,
    chips: ["Rezervasyon motoru", "Doluluk", "Operasyon"],
    stat: { label: "Odak alan", value: "3 dikey" },
    visual: "chart" as const,
  },
  {
    title: "Sektöre özel ürün yaklaşımı",
    description: "Her dikey için ayrı UX, veri modeli ve panel deneyimi.",
    span: "",
    icon: LayoutGrid,
    accent: ACCENTS.hotel.primary,
    chips: ["Otel", "Bookie", "Clinic Appointment"],
  },
  {
    title: "Mobil uygulama + panel altyapısı",
    description: "Kullanıcı uygulaması ve yönetim paneli tek mimaride.",
    span: "",
    icon: MonitorSmartphone,
    accent: ACCENTS.tech.primary,
    chips: ["iOS / Android", "Web panel"],
  },
  {
    title: "CRM ve tekrar müşteri odağı",
    description: "Misafir, müşteri ve hasta verisini sürdürülebilir ilişkiye dönüştürürüz.",
    span: "lg:col-span-2",
    icon: Repeat,
    accent: ACCENTS.bookie.primary,
    chips: ["Misafir CRM", "Segmentasyon", "Kampanya"],
    stat: { label: "Veri katmanı", value: "CRM Layer" },
    visual: "crm" as const,
  },
  {
    title: "Ölçülebilir operasyon yönetimi",
    description: "Doluluk, randevu ve dönüşüm metrikleri panelde.",
    span: "",
    icon: ChartColumn,
    accent: ACCENTS.clinic.primary,
    chips: ["Analytics", "Doluluk", "Dönüşüm"],
  },
  {
    title: "Uçtan uca ürün teslimi",
    description:
      "Analizden yayına mobil uygulama ve panel altyapısını tek ekipte, net süreçle sunarız.",
    span: "lg:col-span-2",
    icon: Presentation,
    accent: ACCENTS.tech.primary,
    chips: ["Analiz", "Geliştirme", "Yayın"],
    stat: { label: "Süreç", value: "4 adım" },
  },
];
