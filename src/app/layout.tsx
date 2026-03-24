import type { Metadata, Viewport } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Emergency Board-Up & Storefront Glass Repair in Baltimore, MD | 24/7",
    template: "%s | BaltimoreGlassPros",
  },
  description:
    "Fast emergency board-up and storefront glass repair in Baltimore, MD. 24/7 response for break-ins, vandalism, and storm damage. Call now for immediate service.",
  openGraph: {
    title: "Emergency Board-Up & Storefront Glass Repair in Baltimore, MD | 24/7",
    description: "Fast emergency board-up and storefront glass repair in Baltimore, MD. 24/7 response for break-ins, vandalism, and storm damage.",
    locale: "en_US",
    type: "website",
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-brand-dark text-white font-body antialiased">
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
