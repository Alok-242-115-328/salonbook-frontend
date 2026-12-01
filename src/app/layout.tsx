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
        
        {/* 👈 ৪টি ছবির স্লাইডিং ব্যাকগ্রাউন্ড */}
        <div className="animated-bg-slider"></div>

        {/* 👈 হালকা ওভারলে (টেক্সট স্পষ্ট করতে) */}
        <div className="fixed inset-0 z-[-1] bg-white/70 dark:bg-slate-950/80"></div>

        <Providers>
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