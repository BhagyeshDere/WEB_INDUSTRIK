"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Cpu,
  Factory,
  Gauge,
  Wrench,
  Cog,
  Layers,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const isMobile = window.innerWidth < 768;
    const cards = sectionRef.current.querySelectorAll(".cap-card");

    gsap.fromTo(
      cards,
      { opacity: 0, y: isMobile ? 30 : 60 },
      {
        opacity: 1,
        y: 0,
        duration: isMobile ? 0.6 : 0.9,
        ease: "power3.out",
        stagger: isMobile ? 0.12 : 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        py-16 sm:py-20 md:py-24 lg:py-28
        bg-gradient-to-br from-black via-neutral-900 to-black
        text-white overflow-hidden
      "
    >
      {/* ================= GLOW BACKGROUND ================= */}
      <div aria-hidden className="absolute inset-0">
        <div
          className="
            absolute -top-32 left-1/2 -translate-x-1/2
            w-[420px] sm:w-[520px] md:w-[700px]
            h-[420px] sm:h-[520px] md:h-[700px]
            bg-blue-600/20 blur-3xl rounded-full
          "
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* ================= HEADING ================= */}
        <h2
          className="
            text-2xl sm:text-3xl md:text-4xl lg:text-5xl
            font-bold text-center mb-4 sm:mb-6
          "
        >
          Our Capabilities
        </h2>

        <p
          className="
            text-gray-400
            max-w-3xl mx-auto text-center
            mb-12 sm:mb-16 md:mb-20
            text-sm sm:text-base md:text-lg
            leading-relaxed
          "
        >
          INDUSTRIK delivers end-to-end industrial manufacturing capabilities
          engineered for precision, scalability, and long-term performance.
        </p>

        {/* ================= CARDS ================= */}
        <div
          className="
            grid gap-6 sm:gap-8 md:gap-10
            sm:grid-cols-2
            md:grid-cols-3
          "
        >
          {[
            {
              icon: Cpu,
              title: "Precision CNC Machining",
              text: "High-accuracy CNC systems designed for complex components with tight tolerances.",
            },
            {
              icon: Factory,
              title: "Industrial Automation",
              text: "Robotics, sensors, and intelligent control systems for safer and faster production.",
            },
            {
              icon: Gauge,
              title: "Heavy-Duty Forming",
              text: "Hydraulic presses and forming machines for high-force applications.",
            },
            {
              icon: Wrench,
              title: "Custom Machine Design",
              text: "Tailor-made machines engineered for specific production workflows.",
            },
            {
              icon: Cog,
              title: "High-Performance Systems",
              text: "Machines optimized for continuous operation and minimal maintenance.",
            },
            {
              icon: Layers,
              title: "Scalable Manufacturing",
              text: "Solutions designed to grow seamlessly with production demand.",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="
                  cap-card
                  bg-white/5 backdrop-blur-xl
                  border border-white/10
                  rounded-2xl
                  p-6 sm:p-8
                  hover:border-blue-500/40
                  hover:shadow-[0_0_40px_rgba(59,130,246,0.25)]
                  transition
                "
              >
                <div
                  className="
                    w-12 h-12 sm:w-14 sm:h-14
                    flex items-center justify-center
                    rounded-xl bg-blue-600/20 mb-4 sm:mb-6
                  "
                >
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-blue-500" />
                </div>

                <h3
                  className="
                    text-base sm:text-lg md:text-xl
                    font-semibold mb-2 sm:mb-3
                  "
                >
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
