"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pageRef.current) return;

    const ctx = gsap.context(() => {
      // HERO
      gsap.from(".hero-animate", {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
      });

      // FORM
      gsap.from(".form-animate", {
        opacity: 0,
        x: -60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".form-animate",
          start: "top 80%",
        },
      });

      // INFO
      gsap.from(".info-animate", {
        opacity: 0,
        x: 60,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".info-animate",
          start: "top 80%",
        },
      });

      // MAP
      gsap.from(".map-animate", {
        opacity: 0,
        scale: 0.95,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".map-animate",
          start: "top 80%",
        },
      });

      gsap.from(".map-card-animate", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".map-animate",
          start: "top 75%",
        },
      });

      // TRUST STRIP
      gsap.from(".trust-animate", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".trust-section",
          start: "top 80%",
        },
      });

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="bg-black text-white overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="relative pt-24 md:pt-28 pb-14 md:pb-16">
        <div
          aria-hidden
          className="absolute inset-0
                     bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.22),transparent_65%)]"
        />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <p className="hero-animate text-sm tracking-[0.35em] text-blue-500 mb-6 uppercase">
            Contact INDUSTRIK
          </p>

          <h1 className="hero-animate text-3xl sm:text-4xl md:text-6xl font-serif font-semibold mb-8">
            Let’s Engineer the{" "}
            <span className="text-blue-500">Future Together</span>
          </h1>

          <p className="hero-animate text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Connect with our engineering experts to discuss industrial
            machines, automation systems, or fully customized manufacturing
            solutions.
          </p>
        </div>
      </section>

      {/* ================= MAIN GRID ================= */}
      <section className="py-14">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-20">

          {/* FORM */}
          <div className="form-animate relative bg-white/5 backdrop-blur-xl
                          border border-white/10
                          rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl">
            <h2 className="text-xl md:text-2xl font-semibold mb-8">
              Send Us a Message
            </h2>

            {[
              { label: "Full Name", placeholder: "Your full name", type: "text" },
              { label: "Email Address", placeholder: "you@company.com", type: "email" },
              { label: "Company (Optional)", placeholder: "Company name", type: "text" },
            ].map((field) => (
              <div key={field.label} className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {field.label}
                </label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  className="w-full bg-black/40 border border-white/10
                             rounded-lg px-4 py-3 text-white
                             focus:outline-none focus:ring-2
                             focus:ring-blue-500"
                />
              </div>
            ))}

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Project Details
              </label>
              <textarea
                rows={5}
                placeholder="Describe your requirements..."
                className="w-full bg-black/40 border border-white/10
                           rounded-lg px-4 py-3 text-white
                           focus:outline-none focus:ring-2
                           focus:ring-blue-500 resize-none"
              />
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-700
                               transition py-4 rounded-lg
                               font-semibold text-lg">
              Submit Inquiry
            </button>
          </div>

          {/* INFO */}
          <div className="info-animate flex flex-col justify-center">
            <h2 className="text-xl md:text-2xl font-semibold mb-8">
              Get in Touch
            </h2>

            <p className="text-gray-300 mb-10 leading-relaxed">
              Our experts are ready to support your production goals.
            </p>

            <div className="space-y-8">
              <div>
                <p className="text-sm uppercase tracking-wide text-blue-500 mb-2">
                  Email
                </p>
                <p className="text-lg">contact@industrik.com</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wide text-blue-500 mb-2">
                  Phone
                </p>
                <p className="text-lg">+91 98765 43210</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wide text-blue-500 mb-2">
                  Location
                </p>
                <p className="text-lg">Industrial Area, Maharashtra, India</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="relative py-20 md:py-28 bg-[#0b0f14] overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-6">

          <div className="map-animate relative h-[320px] sm:h-[400px] md:h-[460px]
                          rounded-3xl overflow-hidden
                          bg-white/5 backdrop-blur-xl
                          border border-white/10 shadow-2xl">
            <iframe
              src="https://www.google.com/maps?q=Industrial%20Area%20Maharashtra%20India&output=embed"
              loading="lazy"
              className="absolute inset-0 w-full h-full saturate-125"
            />

            <div className="map-card-animate absolute bottom-6 left-6
                            bg-black/70 backdrop-blur-xl
                            border border-white/10
                            rounded-2xl px-6 py-4 shadow-xl">
              <h3 className="text-lg font-semibold mb-1">
                INDUSTRIK Manufacturing Facility
              </h3>
              <p className="text-gray-300 text-sm">
                Maharashtra, India
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= TRUST STRIP ================= */}
      <section className="trust-section py-20 bg-[#0b0f14]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 md:gap-12 text-center">
          {[
            {
              title: "Industry Expertise",
              text: "Decades of industrial experience.",
            },
            {
              title: "Custom Engineering",
              text: "Solutions tailored to your needs.",
            },
            {
              title: "Reliable Support",
              text: "Long-term service & assistance.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="trust-animate bg-white/5 border border-white/10
                         rounded-2xl p-8 md:p-10"
            >
              <h3 className="text-xl font-semibold mb-4">
                {item.title}
              </h3>
              <p className="text-gray-300">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
