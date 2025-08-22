import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "Monocular 3D Tracking — Demo",
  description: "Frontend demo + UI showcase for monocular 3D object tracking.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-950 text-neutral-100 antialiased relative">
        {/* background */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-grid bg-radial" />
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
