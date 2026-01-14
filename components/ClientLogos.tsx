"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const LOGOS = [
  "/images/clients/client1.png",
  "/images/clients/client2.png",
  "/images/clients/client3.png",
  "/images/clients/client4.png",
];

export default function ClientLogos() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(".client-logo", { opacity: 1, y: 0 });

      gsap.from(".client-logo", {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative py-36 overflow-hidden
        bg-[#0b0f19]
        text-white
      "
    >
      {/* ================= BACKGROUND GLOW ================= */}
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2
                   w-[900px] h-[900px]
                   bg-blue-600/20 rounded-full blur-3xl"
      />

      <div
        aria-hidden
        className="absolute bottom-[-300px] right-[-300px]
                   w-[700px] h-[700px]
                   bg-cyan-500/20 rounded-full blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        {/* ================= HEADING ================= */}
        <span className="inline-block mb-6 px-4 py-1
                         text-sm font-semibold tracking-widest
                         uppercase rounded-full
                         bg-blue-500/10 text-blue-400">
          Partnerships
        </span>

        <h2 className="text-4xl md:text-5xl font-extrabold mb-20">
          Trusted by{" "}
          <span className="bg-gradient-to-r from-blue-500 to-cyan-400
                           bg-clip-text text-transparent">
            Industry Leaders
          </span>
        </h2>

        {/* ================= LOGOS GRID ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 items-center">
          {LOGOS.map((logo, index) => (
            <div
              key={index}
              className="
                client-logo group relative
                flex items-center justify-center
                h-[140px]
                rounded-3xl
                bg-white/5 backdrop-blur-xl
                border border-white/10
                shadow-xl
                transition-all duration-500
                hover:-translate-y-2 hover:shadow-2xl
              "
            >
              {/* Gradient Glow Border */}
              <div
                aria-hidden
                className="
                  absolute inset-0 rounded-3xl
                  bg-gradient-to-r from-blue-500/30 via-cyan-400/30 to-blue-500/30
                  opacity-0 group-hover:opacity-100
                  blur-xl transition duration-500
                "
              />

              {/* Logo */}
              <Image
                src={logo}
                alt={`Client ${index + 1}`}
                width={200}
                height={100}
                className="
                  relative z-10
                  object-contain
                  grayscale group-hover:grayscale-0
                  scale-90 group-hover:scale-100
                  transition duration-500
                "
                priority
              />
            </div>
          ))}
        </div>

        {/* ================= TRUST LINE ================= */}
        <p className="mt-20 text-gray-400 text-sm uppercase tracking-widest">
          Powering global manufacturing excellence
        </p>
      </div>
    </section>
  );
}
