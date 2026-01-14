"use client";

import Image from "next/image";

export default function IndustryFeatures() {
  return (
    <section
      className="
        relative bg-black text-white overflow-hidden
        py-16 sm:py-20 md:py-24 lg:py-36
      "
    >
      {/* ================= BACKGROUND GRID ================= */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]
                   bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),
                       linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)]
                   bg-[size:48px_48px]"
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* ================= HEADER ================= */}
        <div className="animate max-w-3xl mb-12 sm:mb-16 md:mb-24">
          <p className="text-xs sm:text-sm tracking-[0.35em] text-blue-500 mb-3 uppercase">
            Industrial Intelligence
          </p>

          <h2
            className="
              text-2xl sm:text-3xl md:text-5xl lg:text-6xl
              font-serif font-semibold
              mb-4 sm:mb-6 leading-tight
            "
          >
            Smart Manufacturing <br />
            <span className="text-blue-500">Insights & Control</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
            A unified intelligence layer that connects machines, data, and
            operations into a real-time, AI-driven manufacturing ecosystem.
          </p>
        </div>

        {/* ================= IMAGE PANELS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-16 md:mb-32">
          {[
            {
              img: "/images/industry-auto.jpg",
              title: "Connected Automation Systems",
              desc: "Digitally connected machines enabling real-time monitoring and intelligent automation.",
            },
            {
              img: "/images/industry-heavy.jpg",
              title: "Heavy Industrial Intelligence",
              desc: "AI-powered insights for large-scale, high-load industrial environments.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="
                animate group relative
                h-[260px] sm:h-[320px] md:h-[380px] lg:h-[420px]
                rounded-3xl overflow-hidden
                border border-white/10 bg-black
                hover:border-blue-500/40
                transition-all duration-500
              "
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                className="
                  object-cover scale-105
                  group-hover:scale-110
                  transition-transform duration-700
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

              <div className="absolute bottom-0 p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-1 sm:mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-300 text-xs sm:text-sm max-w-md">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ================= CONTROL CORE + MODULES ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 mb-16 md:mb-32 items-center">

          {/* LEFT */}
          <div
            className="
              animate relative
              h-[300px] sm:h-[340px] md:h-[380px] lg:h-[420px]
              rounded-3xl
              bg-[#0b0f14] border border-white/10
              overflow-hidden shadow-2xl
            "
          >
            <div
              aria-hidden
              className="absolute inset-0
                         bg-[radial-gradient(80%_80%_at_50%_50%,rgba(59,130,246,0.22),transparent_65%)]"
            />

            <div className="relative h-full flex flex-col justify-center px-6 sm:px-10 md:px-12">
              <p className="text-xs tracking-widest text-blue-400 uppercase mb-3">
                Central Control Core
              </p>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-semibold mb-4 md:mb-6">
                Unified Manufacturing Intelligence
              </h3>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-md">
                Centralized command system delivering live operational data,
                predictive insights, and intelligent automation control.
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {[
              "Real-time Machine Monitoring",
              "Predictive Maintenance",
              "Production Analytics",
              "Digital Twin Simulation",
              "Energy Optimization",
              "Unified Control Dashboard",
            ].map((title, i) => (
              <div
                key={i}
                className="
                  animate rounded-2xl
                  bg-white/5 backdrop-blur-xl
                  border border-white/10
                  p-6 sm:p-8
                  hover:border-blue-500/40
                  transition
                "
              >
                <h4 className="text-base sm:text-lg font-semibold mb-2">
                  {title}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Advanced intelligence module integrated into your production workflow.
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* ================= FOOT NOTE ================= */}
        <div className="animate text-center max-w-3xl mx-auto">
          <p className="text-gray-400 text-xs sm:text-sm">
            INDUSTRIK’s Industrial Intelligence platform is designed to scale
            seamlessly across factories, production lines, and global
            manufacturing operations.
          </p>
        </div>

      </div>
    </section>
  );
}
