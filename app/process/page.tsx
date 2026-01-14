"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ProcessPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      step: "01",
      title: "Design & Engineering",
      description:
        "Our engineering team collaborates closely with clients to transform requirements into optimized industrial designs using advanced digital tools.",
      features: [
        "3D CAD Modeling",
        "Flow Simulation",
        "Capacity Planning",
        "Custom Configuration",
      ],
    },
    {
      step: "02",
      title: "Precision Fabrication",
      description:
        "High-precision fabrication using CNC machining centers and premium-grade materials to achieve micron-level accuracy.",
      features: [
        "CNC Machining",
        "Laser Cutting",
        "Material Traceability",
        "Tolerance Control",
      ],
    },
    {
      step: "03",
      title: "Assembly & Automation",
      description:
        "Integrated mechanical, electrical, and automation assembly to deliver intelligent, production-ready machines.",
      features: [
        "Mechanical Assembly",
        "PLC Integration",
        "Robotics & Sensors",
        "System Calibration",
      ],
    },
    {
      step: "04",
      title: "Quality Testing",
      description:
        "Every machine undergoes rigorous testing under real-world operating conditions to ensure reliability and compliance.",
      features: [
        "Load Testing",
        "Safety Validation",
        "Performance Benchmarking",
        "Endurance Testing",
      ],
    },
    {
      step: "05",
      title: "Packaging & Dispatch",
      description:
        "Industrial-grade packaging and global logistics ensure machines arrive safely and ready for installation.",
      features: [
        "Protective Packaging",
        "Export Compliance",
        "Global Logistics",
        "On-Time Delivery",
      ],
    },
  ];

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power4.out",
        stagger: 0.2,
      });

      gsap.utils.toArray<HTMLElement>(".process-section").forEach((section) => {
        const step = section.querySelector(".step-animate");
        const content = section.querySelectorAll(".content-animate");
        const line = section.querySelector(".line-animate");
        const items = section.querySelectorAll(".feature-animate");

        gsap.from(step, {
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        });

        gsap.from(content, {
          opacity: 0,
          y: 40,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        });

        if (line) {
          gsap.from(line, {
            scaleY: 0,
            transformOrigin: "top",
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              once: true,
            },
          });
        }

        gsap.from(items, {
          opacity: 0,
          x: 30,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-black text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="pt-28 sm:pt-32 md:pt-40 pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <p className="hero-animate text-sm tracking-[0.35em] text-blue-500 uppercase mb-6">
            Manufacturing Process
          </p>

          <h1 className="hero-animate text-3xl sm:text-4xl md:text-6xl font-serif font-semibold mb-8">
            From Concept to{" "}
            <span className="text-blue-500">Industrial Reality</span>
          </h1>

          <p className="hero-animate text-gray-400 max-w-3xl text-base sm:text-lg leading-relaxed">
            A structured, technology-driven workflow engineered to deliver
            precision-built industrial machines at scale.
          </p>
        </div>
      </section>

      {/* ================= PROCESS SECTIONS ================= */}
      {steps.map((item, index) => {
        const isGray = index % 2 !== 0;

        return (
          <section
            key={item.step}
            className={`process-section relative py-20 md:py-32 ${
              isGray ? "bg-[#0b0f14]" : "bg-black"
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

              {/* LEFT */}
              <div>
                <div className="step-animate text-blue-500/25 text-[88px] sm:text-[110px] md:text-[120px] font-serif leading-none mb-6">
                  {item.step}
                </div>

                <h2 className="content-animate text-2xl sm:text-3xl md:text-4xl font-serif font-semibold mb-6">
                  {item.title}
                </h2>

                <p className="content-animate text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </div>

              {/* RIGHT */}
              <div className="relative pl-6 sm:pl-8">

                {/* Vertical Line */}
                <div
                  aria-hidden
                  className="line-animate absolute left-1 top-0 bottom-0 w-px
                             bg-gradient-to-b
                             from-blue-500/40 via-white/10 to-transparent"
                />

                <ul className="space-y-6 sm:space-y-8">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="feature-animate group relative flex items-start gap-5 sm:gap-6"
                    >
                      <span
                        className="
                          mt-1 w-3 h-3 rounded-full bg-blue-500
                          shadow-[0_0_0_6px_rgba(59,130,246,0.15)]
                          group-hover:shadow-[0_0_0_10px_rgba(59,130,246,0.25)]
                          transition
                        "
                      />

                      <div>
                        <p className="text-base sm:text-lg font-medium text-white mb-1">
                          {feature}
                        </p>
                        <p className="text-sm text-gray-400 max-w-md">
                          Engineered capability integrated into this phase of
                          manufacturing for accuracy and reliability.
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Divider */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px
                         bg-gradient-to-r from-transparent via-white/10 to-transparent"
            />
          </section>
        );
      })}
    </main>
  );
}
