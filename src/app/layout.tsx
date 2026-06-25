import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://bookieapp.com.tr";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bookie Digital Technologies | Reservation, Appointment & CRM Systems",
  description:
    "Oteller, sosyal mekanlar ve klinikler için rezervasyon, randevu ve CRM odaklı dijital ürünler geliştiriyoruz.",
  openGraph: {
    title: "Bookie Digital Technologies | Reservation, Appointment & CRM Systems",
    description:
      "Oteller, sosyal mekanlar ve klinikler için rezervasyon, randevu ve CRM odaklı dijital ürünler geliştiriyoruz.",
    url: siteUrl,
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
