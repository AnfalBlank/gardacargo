import type { Metadata } from "next";
import { Sofia_Sans } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { StickyWa } from "@/components/site/StickyWa";

const sofia = Sofia_Sans({
  variable: "--font-sofia",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gardacargo.id"),
  title: {
    default: "Garda Cargo — Cargo Udara Cepat, Aman & Terpercaya",
    template: "%s · Garda Cargo",
  },
  description:
    "Garda Cargo adalah partner logistik udara untuk pengiriman cepat ke seluruh Indonesia. Same day, next day, project cargo, dangerous goods handling, dan corporate logistics dengan SLA terjamin.",
  keywords: [
    "cargo udara indonesia",
    "jasa cargo pesawat",
    "cargo cepat",
    "cargo same day",
    "ekspedisi udara",
    "garda cargo",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Garda Cargo — Cepat, Aman, Terpercaya",
    description:
      "Partner logistik udara Indonesia. Same day, next day, project cargo, dan corporate logistics.",
    siteName: "Garda Cargo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Garda Cargo — Cepat, Aman, Terpercaya",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${sofia.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
        <Nav />
        <StickyWa />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
