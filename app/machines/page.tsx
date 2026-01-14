"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import MachineCard from "@/components/MachineCard";
import MachineCompareTable from "@/components/MachineCompareTable";
import CapabilitiesSection from "./CapabilitiesSection";

gsap.registerPlugin(ScrollTrigger);

export default function MachinesPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".section").forEach((section) => {
        const items = section.querySelectorAll(".animate");
        if (!items.length) return;

        gsap.from(items, {
          opacity: 0,
          y: isMobile ? 30 : 60,
          duration: isMobile ? 0.6 : 1,
          stagger: isMobile ? 0.1 : 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="bg-black text-white overflow-x-hidden"
    >
      {/* ================= PAGE HEADER ================= */}
      <section className="section relative pt-28 sm:pt-32 md:pt-40 pb-20 sm:pb-24 md:pb-32">
        <div
          aria-hidden
          className="absolute inset-0
          bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.18),transparent_65%)]"
        />

        <div className="relative max-w-7xl mx-auto px-6">
          <p className="animate text-xs sm:text-sm tracking-[0.32em] text-blue-500 mb-4 uppercase">
            Our Capabilities
          </p>

          <h1 className="animate text-3xl sm:text-4xl md:text-6xl font-serif font-semibold mb-6 sm:mb-10">
            Industrial Machines{" "}
            <span className="text-blue-500">Engineered for Scale</span>
          </h1>

          <p className="animate text-gray-300 max-w-4xl text-base sm:text-lg leading-relaxed">
            INDUSTRIK designs and manufactures a comprehensive range of
            industrial machines engineered for precision, automation,
            durability, and continuous heavy-duty manufacturing environments.
          </p>
        </div>
      </section>

      {/* ================= MACHINE GRID ================= */}
      <section className="section relative py-20 sm:py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6">

          <div className="animate text-center mb-14 sm:mb-20 md:mb-24">
            <p className="text-xs sm:text-sm tracking-[0.32em] text-blue-500 mb-4 uppercase">
              Our Product Range
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-semibold">
              Industrial Machines Portfolio
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              ["CNC Milling Machine", "cnc.jpg", "cnc-milling-machine"],
              ["Robotic Arm System", "robot.jpg", "robotic-arm-system"],
              ["Hydraulic Press", "press.jpg", "hydraulic-press"],
              ["CNC Turning Lathe", "lathe.jpg", "cnc-turning-lathe"],
              ["Laser Cutting Machine", "laser.jpg", "laser-cutting-machine"],
              ["Vertical Machining Center", "vmc.jpg", "vertical-machining-center"],
              ["Injection Molding Machine", "molding.jpg", "injection-molding-machine"],
              ["Sheet Metal Bending Machine", "bending.jpg", "sheet-metal-bending-machine"],
            ].map(([title, img, slug]) => (
              <div key={slug} className="animate">
                <MachineCard
                  title={title}
                  img={`/images/machines/${img}`}
                  slug={slug}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPARE ================= */}
      <section className="section bg-[#0b0f14] py-24 sm:py-32 md:py-40">
        <div className="max-w-7xl mx-auto px-6">

          <div className="animate text-center mb-14 sm:mb-20 md:mb-24">
            <p className="text-xs sm:text-sm tracking-[0.32em] text-blue-500 mb-4 uppercase">
              Technical Overview
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-semibold mb-4 sm:mb-6">
              Compare Our Machines
            </h2>

            <p className="text-gray-400 max-w-3xl mx-auto text-base sm:text-lg">
              Evaluate performance, capacity, and technical specifications
              across our industrial machine portfolio.
            </p>
          </div>

          <div className="animate">
            <MachineCompareTable />
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ================= */}
      <section className="section py-24 sm:py-32 md:py-36">
        <div className="max-w-7xl mx-auto px-6">

          <div className="animate text-center mb-14 sm:mb-20">
            <p className="text-xs sm:text-sm tracking-[0.32em] text-blue-500 mb-4 uppercase">
              Why INDUSTRIK
            </p>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold">
              Built for Industrial Excellence
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            {[
              ["01", "Precision Engineering", "Micron-level accuracy through advanced design and calibration."],
              ["02", "Industrial Durability", "Heavy-duty construction built for 24/7 operation."],
              ["03", "Smart Automation", "Integrated automation maximizes efficiency."],
              ["04", "Global Support", "Worldwide installation and technical assistance."],
            ].map(([no, title, text]) => (
              <div
                key={no}
                className="animate relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 sm:p-10"
              >
                <span className="absolute -top-6 -right-4 text-[72px] font-extrabold text-blue-500/10">
                  {no}
                </span>
                <div className="h-1 w-14 bg-blue-500 mb-6" />
                <h3 className="text-lg font-semibold mb-3">{title}</h3>
                <p className="text-gray-300 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CAPABILITIES ================= */}
      <section className="section">
        <CapabilitiesSection />
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="section relative py-24 sm:py-32 md:py-40 text-center">
        <div
          aria-hidden
          className="absolute inset-0
          bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.22),transparent_65%)]"
        />

        <div className="animate relative max-w-4xl mx-auto px-6">
          <p className="text-xs sm:text-sm tracking-[0.32em] text-blue-500 mb-4 uppercase">
            Custom Engineering
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-semibold mb-8 sm:mb-12">
            Need a Custom Industrial Solution?
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto mb-10 sm:mb-14 text-base sm:text-lg">
            Our engineering team designs custom machines tailored to specific
            production requirements.
          </p>

          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700
            px-10 sm:px-14 py-4 sm:py-5
            text-base sm:text-lg font-semibold transition"
          >
            Contact Our Experts
          </a>
        </div>
      </section>
    </main>
  );
}
