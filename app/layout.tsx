import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "INDUSTRIK | Industrial Machine Manufacturing",
  description:
    "INDUSTRIK delivers precision-engineered industrial machines for modern manufacturing, automation, and heavy-duty industries.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#05070d] text-white antialiased overflow-x-hidden">

        {/* Navbar */}
        <Navbar />

        {/* Page Transition */}
        <main className="relative min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
