import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Chatbot from "@/components/Chatbot";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "XCoachKart | Professional Doorstep Fitness Coaching in Delhi NCR",
  description: "Redefine your fitness with XCoachKart. We deliver certified personal trainers for 1-hour doorstep sessions, custom workouts, and nutrition guidance directly to your home. Serving Delhi, Gurugram, Noida, Ghaziabad & Faridabad.",
  keywords: [
    "fitness coaching Delhi NCR",
    "personal trainer doorstep",
    "home fitness coach Noida",
    "fitness trainer Gurugram",
    "doorstep yoga training",
    "strength training home",
    "kids fitness Delhi",
    "society group fitness training"
  ],
  authors: [{ name: "XCoachKart" }],
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    type: "website",
    title: "XCoachKart | Professional Doorstep Fitness Coaching",
    description: "Certified trainers, transparent pricing, and structured 1-hour sessions delivered directly to your doorstep in Delhi NCR. Book a demo session today.",
    images: [{ url: "/images/hero_fitness.png" }]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        {children}
        <Chatbot />
      </body>
    </html>
  );
}
