import type { Metadata } from "next";
import AboutClient from "./AboutClient";

/* ================= SEO METADATA ================= */
export const metadata: Metadata = {
  title: "About INDUSTRIK | Industrial Machine Manufacturer",
  description:
    "Learn about INDUSTRIK, a global industrial machine manufacturer delivering precision-engineered solutions for CNC machining, automation, and heavy industrial manufacturing.",
  keywords: [
    "INDUSTRIK",
    "industrial machines",
    "CNC machines",
    "industrial automation",
    "machine manufacturer",
    "manufacturing solutions",
  ],
  openGraph: {
    title: "About INDUSTRIK",
    description:
      "Precision-engineered industrial machines for modern manufacturing.",
    url: "https://industrik.com/about",
    siteName: "INDUSTRIK",
    type: "website",
  },
};

/* ================= SERVER COMPONENT ================= */
export default function AboutPage() {
  return <AboutClient />;
}
