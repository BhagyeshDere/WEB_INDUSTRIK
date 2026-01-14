"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function QualityPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".section").forEach((section) => {
        const items = section.querySelectorAll(".animate");
        if (!items.length) return;

        gsap.fromTo(
          items,
          { opacity: 0, y: isMobile ? 30 : 60 },
          {
            opacity: 1,
            y: 0,
            duration: isMobile ? 0.6 : 1,
            stagger: isMobile ? 0.1 : 0.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-black text-white overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="section pt-28 sm:pt-32 md:pt-36 mb-20 md:mb-36">
        <div className="max-w-7xl mx-auto px-6">
          <p className="animate text-sm tracking-[0.35em] text-blue-500 uppercase mb-6">
            Quality & Compliance
          </p>

          <h1 className="animate text-3xl sm:text-4xl md:text-6xl font-serif font-semibold mb-8">
            Uncompromising{" "}
            <span className="text-blue-500">Quality Standards</span>
          </h1>

          <p className="animate text-gray-400 max-w-3xl text-base sm:text-lg leading-relaxed">
            Every INDUSTRIK machine is built under strict quality governance,
            ensuring precision, safety, compliance, and long-term industrial
            reliability across global markets.
          </p>
        </div>
      </section>

      {/* ================= CERTIFICATIONS ================= */}
      <section className="section relative py-20 md:py-36 bg-[#0b0f14]">
        <div
          aria-hidden
          className="absolute inset-0
            bg-[radial-gradient(120%_70%_at_50%_0%,rgba(59,130,246,0.15),transparent_70%)]"
        />

        <div className="relative max-w-7xl mx-auto px-6">

          <div className="animate mb-16 md:mb-24 text-center">
            <p className="text-sm tracking-[0.35em] text-blue-500 uppercase mb-4">
              Certifications
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold">
              Globally Certified
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-base sm:text-lg">
              Our manufacturing processes and machines comply with internationally
              recognized quality, safety, and automation standards.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
            {[
              {
                logo: "/images/certifications/iso.png",
                title: "ISO 9001",
                desc: "Certified quality management system ensuring consistent manufacturing excellence.",
              },
              {
                logo: "/images/certifications/ce.png",
                title: "CE Certified",
                desc: "European conformity for safety, health, and environmental protection.",
              },
              {
                logo: "/images/certifications/iec.png",
                title: "IEC Standards",
                desc: "Compliance with international electrical and automation standards.",
              },
              {
                logo: "/images/certifications/industry4.png",
                title: "Industry 4.0",
                desc: "Smart manufacturing systems ready for digital transformation.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="animate group rounded-3xl p-8 md:p-10
                           bg-white/5 backdrop-blur-xl
                           border border-white/10
                           hover:border-blue-500/40 transition"
              >
                <div className="h-14 mb-6 flex items-center">
                  <img
                    src={item.logo}
                    alt={item.title}
                    className="h-full w-auto object-contain grayscale
                               group-hover:grayscale-0 transition"
                  />
                </div>

                <h3 className="text-lg font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPLIANCE ================= */}
      <section className="section py-20 md:py-28 bg-black">
        <div className="max-w-7xl mx-auto px-6">

          <div className="animate mb-16 text-center">
            <p className="text-sm tracking-[0.35em] text-blue-500 uppercase mb-4">
              Compliance
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold">
              Industry Standards We Follow
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Safety Regulations",
                text: "Machines comply with international safety directives and risk mitigation norms.",
              },
              {
                title: "Electrical & Controls",
                text: "PLC, automation, and electrical systems validated against IEC standards.",
              },
              {
                title: "Environmental Compliance",
                text: "Energy efficiency and sustainable manufacturing practices followed.",
              },
            ].map((item) => (
              <div key={item.title} className="animate">
                <h3 className="text-xl font-semibold mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= QUALITY PROCESS ================= */}
      <section className="section py-20 md:py-36 bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6">

          <div className="animate mb-16 md:mb-24 max-w-3xl">
            <p className="text-sm tracking-[0.35em] text-blue-500 uppercase mb-6">
              Quality Framework
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold mb-8">
              Multi-Stage Quality{" "}
              <span className="text-blue-500">Assurance Process</span>
            </h2>

            <p className="text-gray-400 text-base sm:text-lg leading-relaxed">
              INDUSTRIK follows a structured, audited quality workflow ensuring
              compliance, traceability, and zero-defect delivery.
            </p>
          </div>

          <div className="space-y-14">
            {[
              ["01", "Incoming Material Inspection"],
              ["02", "Precision Machining Verification"],
              ["03", "Electrical & Control Testing"],
              ["04", "Load & Endurance Validation"],
              ["05", "Final Compliance & Release"],
            ].map(([step, title], i) => (
              <div key={step} className="animate flex gap-8">
                <div className="text-blue-500 font-serif text-3xl">
                  {step}
                </div>
                <div className="max-w-2xl">
                  <h3 className="text-xl font-semibold mb-3">{title}</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Comprehensive validation ensuring global quality compliance.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= DOCUMENTATION CTA ================= */}
      <section className="section py-20 md:py-28 bg-black">
        <div className="animate max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.35em] text-blue-500 uppercase mb-6">
            Documentation
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-semibold mb-8">
            Request Quality Documentation
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Access certification records, inspection reports, and compliance
            documentation for your machines.
          </p>

          <a
            href="/contact"
            className="inline-block px-10 py-4
                       bg-blue-600 hover:bg-blue-700
                       text-lg font-semibold transition"
          >
            Request Documents
          </a>
        </div>
      </section>

    </main>
  );
}
