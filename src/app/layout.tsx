import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PulseProvider } from "@/context/PulseContext";

export const metadata: Metadata = {
  title: "NSCT Pulse — AI-Powered HEC NSCT Exam Telemetry Platform",
  description:
    "Adaptive exam preparation, cognitive hesitation telemetry, and self-healing study routines for Pakistan's HEC National Skills Competency Test.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#F7F5EE] text-[#0D0F0C] antialiased">
        <PulseProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </PulseProvider>
      </body>
    </html>
  );
}
