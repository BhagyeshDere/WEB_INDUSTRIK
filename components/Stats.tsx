"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      /* ================= FADE / SLIDE IN ================= */
      gsap.from(".stat-item", {
        opacity: 0,
        y: isMobile ? 25 : 40,
        duration: isMobile ? 0.6 : 0.8,
        stagger: isMobile ? 0.1 : 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      /* ================= COUNT UP ================= */
      gsap.utils.toArray<HTMLElement>(".count").forEach((el) => {
        const endValue = Number(el.dataset.value);
        const suffix = el.dataset.suffix || "";

        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: endValue,
            duration: isMobile ? 1.2 : 1.6,
            ease: "power3.out",
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
            onUpdate: () => {
              el.textContent =
                Math.floor(Number(el.textContent)) + suffix;
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        bg-black border-t border-white/10
        py-16 sm:py-20 md:py-24 lg:py-28
      "
    >
      <div className="max-w-7xl mx-auto px-6">

        <div
          className="
            rounded-3xl
            bg-neutral-900
            border border-white/10
            shadow-2xl
            p-6 sm:p-8 md:p-12 lg:p-16
          "
        >
          {/* HEADER */}
          <p className="text-center text-gray-400 text-xs sm:text-sm mb-8 sm:mb-10 tracking-wide">
            Powering intelligent industrial manufacturing
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">

            {/* LEFT CONTENT */}
            <div className="stat-item">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white mb-4 sm:mb-6">
                End-to-end automation & precision engineering
              </h3>

              <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
                INDUSTRIK delivers high-performance industrial machines
                designed to maximize production efficiency, minimize downtime,
                and scale manufacturing operations across industries worldwide.
              </p>
            </div>

            {/* RIGHT STATS */}
            <div className="relative grid grid-cols-2 gap-y-10 gap-x-6 sm:gap-x-10">

              {/* Dividers */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10" />
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-white/10" />

              {/* STAT 1 */}
              <div className="stat-item text-center">
                <div
                  className="count text-3xl sm:text-4xl md:text-5xl font-bold text-blue-500"
                  data-value="1200"
                  data-suffix="+"
                >
                  0+
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-2">
                  Machines Installed
                </p>
              </div>

              {/* STAT 2 */}
              <div className="stat-item text-center">
                <div
                  className="count text-3xl sm:text-4xl md:text-5xl font-bold text-blue-500"
                  data-value="650"
                  data-suffix="+"
                >
                  0+
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-2">
                  Active Production Lines
                </p>
              </div>

              {/* STAT 3 */}
              <div className="stat-item text-center">
                <div
                  className="count text-3xl sm:text-4xl md:text-5xl font-bold text-blue-500"
                  data-value="38"
                  data-suffix="%"
                >
                  0%
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-2">
                  Efficiency Improvement
                </p>
              </div>

              {/* STAT 4 */}
              <div className="stat-item text-center">
                <div
                  className="count text-3xl sm:text-4xl md:text-5xl font-bold text-blue-500"
                  data-value="20"
                  data-suffix="%"
                >
                  0%
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-2">
                  Downtime Reduction
                </p>
              </div>
            </div>
          </div>

          {/* ACCENT STRIP */}
          <div className="mt-10 sm:mt-14 h-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" />
        </div>
      </div>
    </section>
  );
}
