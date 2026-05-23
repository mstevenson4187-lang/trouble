import type { Metadata } from "next";
import { Cormorant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Trouble — Las Vegas Luxury Concierge",
  description:
    "Come to Vegas. Get into trouble. Reservations that were fully booked, the table that was full, the car out front. Trouble handles the rest.",
  openGraph: {
    title: "Trouble — Las Vegas Luxury Concierge",
    description: "The good kind of trouble.",
    siteName: "Trouble",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
