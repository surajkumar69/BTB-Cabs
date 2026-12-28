import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "BIG TRAVEL BAZAR — Flights, Hotels, Tour Packages, Passport Assistance & BTB Cabs | Patna",
  description:
    "Explore the World with BIG TRAVEL BAZAR, Patna, Bihar. Book flights, hotels, domestic & international tour packages, passport assistance (7764882666), and BTB Cabs (9693136600).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} antialiased`}>
      <body className="min-h-screen bg-[#FFFFFF] text-[#101722] font-sans overflow-x-hidden selection:bg-[#087FE5] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
