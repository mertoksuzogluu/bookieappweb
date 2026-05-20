export const BRAND = {
  name: "Bookie App",
  shortName: "Bookie",
  tagline: "Seçilmiş mekanlara zahmetsiz rezervasyon.",
} as const;

export const COPY = {
  heroLead:
    "İstediğin premium mekânda rezervasyonunu Bookie App ile yap. İstersen hesabını uygulama üzerinden Bookie Pay ile öde — özel indirim fırsatlarından yararlanabilirsin.",
  heroShort:
    "Rezervasyon önce gelir. Ödeme, tamamen sana kalmış bir ayrıcalık.",
  reservation:
    "Seçilmiş restoran, beach club, rooftop ve gece hayatı adreslerinde masa rezervasyonunu tek akışta tamamla.",
  bookiePay:
    "Bookie Pay isteğe bağlı bir ödeme seçeneğidir. Uygulama üzerinden ödediğinde indirim fırsatlarından yararlanabilirsin — zorunlu değil, senin tercihin.",
  closingPunch: "Kolay rezervasyon premium deneyim",
  closingPunchSub:
    "Seçilmiş restoran, beach club ve rooftop'larda — tek dokunuşla.",
} as const;

export const ROUTES = {
  home: "/",
  partner: "/partner-ol",
  howItWorks: "/nasil-calisir",
  app: "/uygulama",
} as const;

/** App Store — güncelleyin: gerçek uygulama ID’si ile değiştirin */
export const APP_STORE_URL =
  "https://apps.apple.com/tr/app/bookie/id0000000000";

export const NAV_LINKS = [
  { label: "Ana Sayfa", href: ROUTES.home },
  { label: "Nasıl Çalışır", href: ROUTES.howItWorks },
  { label: "Uygulama", href: ROUTES.app },
  { label: "Partner Ol", href: ROUTES.partner },
] as const;

/** Only verified Unsplash URLs (crop) — avoids empty marquee slots */
export const MARQUEE_IMAGES = [
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=640&h=360&fit=crop&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=640&h=360&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=640&h=360&fit=crop&q=80",
] as const;

/** Premium seaside venue — HomeClosing panel backdrop */
/** Partner page — seaside restaurant hero */
export const PARTNER_HERO_IMAGE =
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1920&h=1100&fit=crop&q=85";

export const PARTNER_BENEFITS = [
  {
    title: "Premium görünürlük",
    description: "Seçilmiş mekân ağında hedef kitlenize doğrudan ulaşın.",
  },
  {
    title: "Rezervasyon akışı",
    description: "Masa talepleri tek panelde; operasyon ekibiniz için sade arayüz.",
  },
  {
    title: "Bookie Pay (isteğe bağlı)",
    description: "Ödeme ve indirim slotları — entegrasyon birlikte planlanır.",
  },
] as const;

export const APP_SCREENS = [
  {
    src: "/brand/app-screens/kesfet.png",
    title: "Keşfet",
    description: "Seçilmiş restoran, beach club ve rooftop'ları tek ekranda.",
    aspect: 2048 / 942,
  },
  {
    src: "/brand/app-screens/harita.png",
    title: "Harita",
    description: "Mekânların konumunu İstanbul haritasında keşfet.",
    aspect: 1024 / 471,
  },
  {
    src: "/brand/app-screens/mekan-detay.png",
    title: "Mekan detayı",
    description: "Konum, yorumlar ve mekân bilgisi — tek bakışta.",
    aspect: 2048 / 942,
  },
  {
    src: "/brand/app-screens/rezervasyon.png",
    title: "Rezervasyon",
    description: "Tarih, saat ve Bookie Pay indirim slotları.",
    aspect: 2048 / 942,
  },
  {
    src: "/brand/app-screens/sadakat.png",
    title: "Sadakat",
    description: "Üyelik puanı, seviye ve Bookie Pay ile özel ayrıcalıklar.",
    aspect: 2048 / 942,
  },
] as const;

export const CLOSING_SECTION_IMAGE =
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1600&h=900&fit=crop&q=85";

export const VENUE_PREVIEW = [
  {
    title: "Waterfront",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=1000&fit=crop&q=80",
  },
  {
    title: "Rooftop",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=1000&fit=crop&q=80",
  },
  {
    title: "Beach club",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=1000&fit=crop&q=80",
  },
] as const;

export const USER_FLOW = [
  { step: 1, title: "Premium mekânı seç", detail: "Seçilmiş adresler" },
  { step: 2, title: "Rezervasyonunu yap", detail: "Bookie App" },
  { step: 3, title: "İstersen Bookie Pay", detail: "İndirim fırsatı" },
  { step: 4, title: "Deneyimini yaşa", detail: "" },
] as const;

export const TRUST_STATS = [
  { value: "Seçilmiş", label: "Premium mekânlar" },
  { value: "Tek dokunuş", label: "Rezervasyon akışı" },
  { value: "Bookie App", label: "iOS & Android" },
  { value: "Bookie Pay", label: "İsteğe bağlı ödeme" },
] as const;

export const PARTNER_VENUE_TYPES = [
  "Restoran",
  "Beach club",
  "Rooftop / Lounge",
  "Gece hayatı",
  "Resort / Otel",
  "Diğer",
] as const;

export const FOOTER_LINKS = [
  { label: "Gizlilik", href: "#" },
  { label: "Kullanım Şartları", href: "#" },
  { label: "Partner Ol", href: ROUTES.partner },
  { label: "İletişim", href: "#" },
] as const;
