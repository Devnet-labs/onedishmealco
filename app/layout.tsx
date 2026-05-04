import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "OneDishMealCo — One dish. Done right.",
  description:
    "OneDishMealCo serves a single, perfectly crafted meal each day. Slow-cooked, locally sourced, delivered hot. Order on WhatsApp.",
  keywords: [
    "OneDishMealCo",
    "one dish meal",
    "tiffin service",
    "home-style meals",
    "WhatsApp order",
    "daily meal delivery",
  ],
  openGraph: {
    title: "OneDishMealCo — One dish. Done right.",
    description:
      "A single, perfectly crafted meal each day. Slow-cooked, locally sourced, delivered hot.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-cream-50 text-ink-900 antialiased">{children}</body>
    </html>
  );
}
