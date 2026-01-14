"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutClient() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".about-section").forEach((section) => {
        const items = section.querySelectorAll(".animate");
        if (!items.length) return;

        gsap.fromTo(
          items,
          { opacity: 0, y: isMobile ? 30 : 60 },
          {
            opacity: 1,
            y: 0,
            duration: isMobile ? 0.6 : 1,
            ease: "power4.out",
            stagger: isMobile ? 0.1 : 0.15,
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>(".parallax-img").forEach((img) => {
        gsap.to(img, {
          y: isMobile ? -20 : -40,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-black text-white overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="about-section relative pt-28 sm:pt-32 md:pt-44 pb-20 sm:pb-28 md:pb-36 bg-[#05070d]">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(59,130,246,0.22),transparent_65%)]" />
        <div className="relative max-w-7xl mx-auto px-6">
          <p className="animate text-xs tracking-[0.32em] text-blue-500 mb-4 uppercase">
            About Us
          </p>

          <h1 className="animate text-3xl sm:text-4xl md:text-6xl xl:text-7xl font-serif font-semibold mb-6">
            Engineering Excellence <br />
            at <span className="text-blue-500">INDUSTRIK</span>
          </h1>

          <p className="animate text-gray-300 max-w-4xl text-base sm:text-lg md:text-xl">
            INDUSTRIK is a globally focused industrial machine manufacturing company
            delivering precision-engineered solutions for modern production environments.
          </p>
        </div>
      </section>

      {/* ================= FACILITIES ================= */}
      <section className="about-section py-20 sm:py-28 md:py-40 bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="animate text-center mb-20">
            <p className="text-xs tracking-[0.32em] text-blue-500 mb-4 uppercase">
              Our Facilities
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-semibold">
              Built for Precision & Scale
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {[
              { img: "/images/about-factory.jpg", label: "Advanced Manufacturing Facility" },
              { img: "/images/manufacturing.jpg", label: "High-Precision Production Lines" },
              { img: "/images/design.jpg", label: "Engineering & Design Center" },
            ].map((item, i) => (
              <div
                key={i}
                className="animate group relative h-[260px] rounded-3xl overflow-hidden border border-white/10"
              >
                <Image
                  src={item.img}
                  alt={item.label}
                  fill
                  className="object-cover scale-105 group-hover:scale-110 transition parallax-img"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                <div className="absolute bottom-0 p-6">
                  <h3 className="text-lg font-semibold">{item.label}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="about-section py-20 sm:py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="animate text-xs tracking-[0.32em] text-blue-500 mb-4 uppercase">
              Who We Are
            </p>
            <h2 className="animate text-3xl sm:text-4xl md:text-5xl font-serif font-semibold mb-6">
              Precision-Driven Industrial Manufacturing
            </h2>
            <p className="animate text-gray-300 text-base sm:text-lg mb-4">
              INDUSTRIK designs and manufactures high-performance industrial machines
              built for demanding environments and continuous operation.
            </p>
            <p className="animate text-gray-300 text-base sm:text-lg">
              From CNC machining to robotic automation, our systems power
              manufacturing excellence across industries worldwide.
            </p>
          </div>

          <div className="animate relative h-[420px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/images/performance.jpg"
              alt="Industrial Performance"
              fill
              className="object-cover parallax-img"
            />
            <div className="absolute inset-0 bg-black/35" />
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="about-section py-24 sm:py-32 md:py-40 bg-[#0b0f14]">
        <div className="max-w-7xl mx-auto px-6">

          <div className="animate text-center mb-20">
            <p className="text-xs tracking-[0.32em] text-blue-500 mb-4 uppercase">
              Our Direction
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold">
              Mission & Vision
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            {/* Mission */}
            <div className="animate rounded-3xl bg-white/5 border border-white/10 p-10 hover:border-blue-500/40 transition">
              <h3 className="text-2xl font-serif font-semibold mb-4">
                Our Mission
              </h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                To engineer reliable, precision-driven, and intelligent industrial
                machines that enhance productivity, ensure operational excellence,
                and empower manufacturers to scale efficiently in a competitive
                global market.
              </p>
            </div>

            {/* Vision */}
            <div className="animate rounded-3xl bg-white/5 border border-white/10 p-10 hover:border-blue-500/40 transition">
              <h3 className="text-2xl font-serif font-semibold mb-4">
                Our Vision
              </h3>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                To become a globally recognized leader in industrial manufacturing
                by advancing automation, smart engineering, and sustainable
                technologies that define the future of production.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="about-section py-24 sm:py-32 md:py-40 bg-black">
        <div className="max-w-7xl mx-auto px-6">

          <div className="animate text-center mb-20">
            <p className="text-xs tracking-[0.32em] text-blue-500 mb-4 uppercase">
              Our Principles
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold mb-6">
              Our Core Values
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {[
              {
                no: "01",
                title: "Precision",
                tag: "Engineered Accuracy",
                text: "Micron-level accuracy ensured through advanced engineering and validation.",
              },
              {
                no: "02",
                title: "Reliability",
                tag: "24/7 Industrial Duty",
                text: "Built for continuous, heavy-duty manufacturing environments.",
              },
              {
                no: "03",
                title: "Innovation",
                tag: "Future Ready",
                text: "Smart automation, Industry 4.0, and digital control systems.",
              },
              {
                no: "04",
                title: "Partnership",
                tag: "Long-Term Trust",
                text: "Collaboration beyond delivery, from design to lifetime support.",
              },
            ].map((item) => (
              <div
                key={item.no}
                className="animate relative rounded-3xl bg-white/5 border border-white/10 p-8 hover:border-blue-500/40 transition"
              >
                <span className="absolute -top-6 -right-4 text-[72px] font-extrabold text-blue-500/10">
                  {item.no}
                </span>

                <div className="h-1 w-14 bg-blue-500 mb-5" />

                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-xs uppercase tracking-widest text-blue-400 mb-3">
                  {item.tag}
                </p>

                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="about-section relative py-20 sm:py-28 md:py-40 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.22),transparent_65%)]" />
        <div className="relative max-w-4xl mx-auto px-6">
          <h2 className="animate text-3xl sm:text-4xl md:text-6xl font-serif font-semibold mb-10">
            Build the Future with <span className="text-blue-500">INDUSTRIK</span>
          </h2>
          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 px-12 py-5 text-lg font-semibold transition"
          >
            Contact Our Engineering Team
          </a>
        </div>
      </section>

    </main>
  );
}
