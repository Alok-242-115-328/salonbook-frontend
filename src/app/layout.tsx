import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: { default: "SalonBook | Book your salon visit", template: "%s | SalonBook" },
  description: "Explore salon services, request appointments and manage your bookings online.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative min-h-screen overflow-x-hidden">
        {/* 👈 ধীরগতিতে চলা/জুম হওয়া ব্যাকগ্রাউন্ড ছবি */}
        <div className="animated-bg-image fixed inset-0 z-[-1] bg-cover bg-center bg-no-repeat"></div>

        <Providers>
          {/* 👈 মূল কন্টেন্ট (যাতে ব্যাকগ্রাউন্ডের উপরে দেখা যায়) */}
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}