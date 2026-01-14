"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Machines", href: "/machines" },
  { name: "Process", href: "/process" },
  { name: "Quality", href: "/quality" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ================= SCROLL EFFECT ================= */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header
        className={`
          fixed top-0 left-0 w-full z-50
          transition-all duration-500
          ${scrolled
            ? "bg-black/85 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
            : "bg-transparent"}
        `}
      >
        <div className="w-full px-4 sm:px-8 lg:px-14">
          <div className="h-[72px] sm:h-[78px] flex items-center justify-between">

            {/* ================= LOGO ================= */}
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3"
            >
              <div
                className="
                  relative h-10 w-10
                  flex items-center justify-center
                  rounded-lg
                  bg-gradient-to-br from-blue-600/20 to-cyan-500/10
                  border border-blue-500/40
                "
              >
                <Image
                  src="/images/logo.png"
                  alt="INDUSTRIK Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                  priority
                />
              </div>

              {/* ✅ DESKTOP ONLY TEXT */}
              <span
                className="
                  hidden md:inline-block
                  text-white font-bold
                  tracking-[0.22em]
                  text-sm lg:text-base
                "
              >
                INDUSTRIK
              </span>
            </Link>

            {/* ================= DESKTOP NAV ================= */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`
                      relative text-xs uppercase tracking-[0.28em]
                      transition duration-300
                      ${active
                        ? "text-blue-500"
                        : "text-gray-300 hover:text-white"}
                    `}
                  >
                    {link.name}
                    <span
                      className={`
                        absolute -bottom-2 left-0 h-[2px] bg-blue-500
                        transition-all duration-300
                        ${active ? "w-full" : "w-0 hover:w-full"}
                      `}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* ================= DESKTOP CTA ================= */}
            <div className="hidden md:block">
              <Link
                href="/contact"
                className="
                  px-6 py-3
                  text-sm font-semibold
                  text-white
                  bg-gradient-to-r from-blue-500 to-blue-600
                  hover:from-blue-600 hover:to-blue-700
                  rounded-md transition
                  shadow-[0_0_25px_rgba(59,130,246,0.35)]
                "
              >
                GET QUOTE
              </Link>
            </div>

            {/* ================= MOBILE TOGGLE ================= */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-white"
              aria-label="Toggle menu"
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>

          </div>
        </div>
      </header>

      {/* ================= MOBILE FULLSCREEN MENU ================= */}
      {open && (
        <div
          className="
            fixed inset-0 z-40
            bg-black/95 backdrop-blur-xl
            flex flex-col items-center justify-center
          "
        >
          {/* Close */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-white"
          >
            <X size={32} />
          </button>

          {/* Menu Items */}
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`
                    text-3xl font-serif
                    transition
                    ${active ? "text-blue-500" : "text-gray-300 hover:text-white"}
                  `}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
