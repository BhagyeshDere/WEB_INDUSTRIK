"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

import Hero from "@/components/Hero";
import FeatureBoxes from "@/components/FeatureBoxes";
import IndustryFeatures from "@/components/IndustryFeatures";
import Stats from "@/components/Stats";
import ClientLogos from "@/components/ClientLogos";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isMobile: "(max-width: 767px)",
        isDesktop: "(min-width: 768px)",
      },
      (context) => {
        const { isMobile } = context.conditions!;

        const sections = gsap.utils.toArray<HTMLElement>(".section");

        sections.forEach((section) => {
          const items = section.querySelectorAll(".animate");
          if (!items.length) return;

          gsap.fromTo(
            items,
            {
              opacity: 0,
              y: isMobile ? 30 : 70,
            },
            {
              opacity: 1,
              y: 0,
              duration: isMobile ? 0.6 : 1,
              stagger: isMobile ? 0.08 : 0.15,
              ease: "power4.out",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        ScrollTrigger.refresh();
      }
    );

    return () => {
      mm.revert();
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <main
      ref={pageRef}
      className="bg-black text-white overflow-x-hidden"
    >
      {/* ================= HERO ================= */}
      <Hero />

      {/* ================= FEATURE BOXES ================= */}
      <section className="section">
        <FeatureBoxes />
      </section>

      {/* ================= INDUSTRY FEATURES ================= */}
      <section className="section">
        <IndustryFeatures />
      </section>

      {/* ================= STATS ================= */}
      <section className="section">
        <Stats />
      </section>

      {/* ================= CLIENT LOGOS ================= */}
      <section className="section">
        <ClientLogos />
      </section>

      {/* ================= ABOUT ================= */}
      <section className="section bg-black py-20 sm:py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* TEXT */}
          <div className="animate">
            <p className="text-xs sm:text-sm tracking-[0.3em] uppercase text-blue-500 mb-4">
              OUR PHILOSOPHY
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-serif font-semibold mb-6 leading-tight">
              Where Industrial{" "}
              <span className="text-blue-500">Precision</span> Meets Reliability
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed mb-4">
              INDUSTRIK designs and manufactures advanced industrial machinery
              meeting global standards of precision, automation, and durability.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
              Every system is engineered to perform continuously in demanding
              environments worldwide.
            </p>
          </div>

          {/* IMAGE */}
          <div className="relative h-[260px] sm:h-[320px] md:h-[380px] lg:h-[440px]
                          rounded-3xl overflow-hidden shadow-2xl animate">
            <Image
              src="/images/about-factory.jpg"
              alt="Industrial Manufacturing"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ================= */}
      <section className="section bg-[#0b0f14] py-20 sm:py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">

          <div className="animate text-center mb-12 sm:mb-16 md:mb-24">
            <p className="text-xs sm:text-sm tracking-[0.3em] text-blue-500 mb-4">
              WHY INDUSTRIK
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-serif font-semibold">
              Trusted by Industries Worldwide
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-16">
            {[
              {
                num: "01",
                title: "Engineering Excellence",
                text: "Designed by expert engineers using advanced CAD and industrial simulations.",
              },
              {
                num: "02",
                title: "Turnkey Solutions",
                text: "From consultation to installation and long-term maintenance support.",
              },
              {
                num: "03",
                title: "Global Support",
                text: "24/7 technical assistance with service centers across 45+ countries.",
              },
            ].map((item) => (
              <div key={item.num} className="animate">
                <div className="text-blue-500 text-3xl md:text-4xl font-serif mb-3">
                  {item.num}
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section bg-[#0b0f14] py-20 sm:py-24 md:py-32">
        <div className="animate text-center max-w-4xl mx-auto px-6">
          <p className="text-xs sm:text-sm tracking-[0.3em] text-blue-500 mb-4">
            START YOUR PROJECT
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-serif font-semibold mb-8">
            Ready to Engineer{" "}
            <span className="text-blue-500">Your Solution?</span>
          </h2>

          <a
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700
                       px-8 py-4 text-sm sm:text-base font-semibold transition"
          >
            REQUEST INDUSTRIAL QUOTATION
          </a>
        </div>
      </section>
    </main>
  );
}
