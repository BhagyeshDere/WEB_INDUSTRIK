"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="
        relative bg-black border-t border-white/10
        mt-20 sm:mt-28 md:mt-40
      "
    >
      {/* ================= GLOW BACKGROUND ================= */}
      <div
        aria-hidden
        className="
          absolute inset-x-0 -top-32 sm:-top-40 h-64 sm:h-72
          bg-gradient-to-r from-blue-600/20 via-cyan-500/20 to-blue-600/20
          blur-3xl opacity-40
        "
      />

      <div className="relative max-w-7xl mx-auto px-6 py-16 sm:py-20">

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">

          {/* ================= BRAND ================= */}
          <div>
            <Link href="/" className="flex items-center gap-4 mb-6 group">
              <div
                className="
                  relative h-10 w-10 sm:h-11 sm:w-11
                  flex items-center justify-center
                  rounded-lg
                  bg-gradient-to-br from-blue-600/20 to-cyan-500/10
                  border border-blue-500/40
                  group-hover:shadow-[0_0_30px_rgba(59,130,246,0.7)]
                  transition-all duration-300
                "
              >
                <Image
                  src="/images/logo.png"
                  alt="INDUSTRIK Logo"
                  width={60}
                  height={60}
                  className="object-contain"
                  priority
                />
              </div>

              <p className="text-white text-base sm:text-lg font-bold tracking-[0.22em]">
                INDUSTRIK
              </p>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Precision-engineered industrial machines designed for reliability,
              automation, and next-generation manufacturing environments.
            </p>
          </div>

          {/* ================= NAV ================= */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-6 tracking-wide">
              Navigation
            </h4>

            <ul className="space-y-3 sm:space-y-4 text-sm">
              {["Home", "About", "Machines", "Process", "Quality", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`/${item === "Home" ? "" : item.toLowerCase()}`}
                      className="text-gray-400 hover:text-blue-400 transition"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* ================= SERVICES ================= */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-6 tracking-wide">
              Capabilities
            </h4>

            <ul className="space-y-3 sm:space-y-4 text-sm text-gray-400">
              <li>Precision Engineering</li>
              <li>Industrial Automation</li>
              <li>Custom Machine Design</li>
              <li>Predictive Maintenance</li>
              <li>Global Support</li>
            </ul>
          </div>

          {/* ================= CONTACT ================= */}
          <div>
            <h4 className="text-white font-semibold mb-4 sm:mb-6 tracking-wide">
              Contact
            </h4>

            <ul className="space-y-3 sm:space-y-4 text-sm text-gray-400">
              <li>contact@industrik.com</li>
              <li>+91 98765 43210</li>
              <li>
                Industrial Area<br />
                Maharashtra, India
              </li>
            </ul>
          </div>
        </div>

        {/* ================= FOOTER BOTTOM ================= */}
        <div
          className="
            mt-12 sm:mt-16 pt-6 sm:pt-8
            border-t border-white/10
            flex flex-col sm:flex-row
            items-center justify-between
            gap-4
            text-center sm:text-left
          "
        >
          <p className="text-gray-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} INDUSTRIK Industries. All rights reserved.
          </p>

          <p className="text-gray-500 text-xs sm:text-sm tracking-wide">
            ENGINEERED FOR INDUSTRY
          </p>
        </div>

      </div>
    </footer>
  );
}
