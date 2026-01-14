"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;

    gsap.from(".hero-animate", {
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.15,
      ease: "power4.out",
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100svh] bg-black overflow-hidden flex items-center"
    >
      {/* ================= BACKGROUND IMAGE ================= */}
      <Image
        src="/images/hero1.jpg"
        alt="Industrial Systems"
        fill
        priority
        className="object-cover"
      />

      {/* ================= OVERLAY ================= */}
      <div className="absolute inset-0 bg-black/70" />

      {/* ================= CONTENT ================= */}
      <div className="relative z-10 w-full flex justify-center">
        <div
          className="
            max-w-5xl
            w-full
            px-6
            text-center
          "
        >
          {/* EYEBROW */}
          <p
            className="
              hero-animate
              text-xs sm:text-sm
              tracking-[0.35em]
              text-blue-400
              mb-5
            "
          >
            SINCE 1995 • GLOBAL EXCELLENCE
          </p>

          {/* HEADLINE */}
          <h1
            className="
              hero-animate
              font-serif font-semibold
              text-[34px]
              sm:text-[44px]
              md:text-[60px]
              lg:text-[72px]
              leading-[1.08]
              mb-6
            "
          >
            Engineering Advanced{" "}
            <span className="text-blue-500">
              Industrial Systems
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              hero-animate
              max-w-3xl
              mx-auto
              text-gray-300
              text-sm sm:text-base md:text-lg
              leading-relaxed
              mb-10
            "
          >
            Precision-engineered machinery for industrial-scale manufacturing,
            built to global standards of performance and reliability.
          </p>

          {/* CTA BUTTONS */}
          <div
            className="
              hero-animate
              flex
              flex-col sm:flex-row
              items-center
              justify-center
              gap-4 sm:gap-6
            "
          >
            <Link
              href="/machines"
              className="
                px-10 py-4
                bg-blue-600 hover:bg-blue-700
                text-sm sm:text-base
                font-semibold
                transition
                min-w-[220px]
                text-center
              "
            >
              VIEW MACHINERY
            </Link>

            <Link
              href="/contact"
              className="
                px-10 py-4
                border border-white/30
                hover:border-blue-500
                text-sm sm:text-base
                font-semibold
                transition
                min-w-[220px]
                text-center
              "
            >
              REQUEST QUOTE
            </Link>
          </div>
        </div>
      </div>

      {/* ================= SCROLL ================= */}
      <div
        className="
          absolute bottom-8
          left-1/2 -translate-x-1/2
          text-xs tracking-[0.35em]
          text-gray-400
        "
      >
        SCROLL
      </div>
    </section>
  );
}
