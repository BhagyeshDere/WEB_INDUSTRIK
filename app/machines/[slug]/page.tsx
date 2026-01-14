import Link from "next/link";
import Image from "next/image";

/* ================= MACHINE DATA ================= */
const MACHINE_DATA: Record<
  string,
  {
    title: string;
    image: string;
    description: string;
    specs: string[];
  }
> = {
  "cnc-milling-machine": {
    title: "CNC Milling Machine",
    image: "/images/machines/cnc.jpg",
    description:
      "High-precision CNC milling machine engineered for complex industrial manufacturing operations requiring accuracy, stability, and continuous performance.",
    specs: [
      "Accuracy: ±0.01 mm",
      "Spindle Speed: 12,000 RPM",
      "Material Compatibility: Steel, Aluminum, Alloys",
      "Control System: CNC / PLC",
      "Duty Cycle: 24/7 Industrial Operation",
    ],
  },

  "robotic-arm-system": {
    title: "Robotic Arm System",
    image: "/images/machines/robot.jpg",
    description:
      "Advanced robotic arm system designed for industrial automation, assembly, welding, and precision material handling applications.",
    specs: [
      "Payload Capacity: Up to 50 kg",
      "Reach Radius: 1800 mm",
      "Repeatability: ±0.02 mm",
      "Integration: Industry 4.0 Ready",
      "Operation Mode: Continuous Duty",
    ],
  },

  "hydraulic-press": {
    title: "Hydraulic Press",
    image: "/images/machines/press.jpg",
    description:
      "Heavy-duty hydraulic press built for forming, molding, and high-force industrial manufacturing applications.",
    specs: [
      "Press Force: Up to 500 Tons",
      "Frame: Reinforced Steel Structure",
      "Control System: Hydraulic + PLC",
      "Safety: Multi-layer Protection",
      "Application: Heavy Industrial Use",
    ],
  },

  "cnc-turning-lathe": {
    title: "CNC Turning Lathe",
    image: "/images/machines/lathe.jpg",
    description:
      "Precision CNC turning lathe designed for cylindrical components with high surface finish and dimensional accuracy.",
    specs: [
      "Turning Accuracy: ±0.01 mm",
      "Max Turning Diameter: 400 mm",
      "Spindle Speed: 4,500 RPM",
      "Material Support: Steel, Brass, Aluminum",
      "Operation: Continuous Production",
    ],
  },

  "laser-cutting-machine": {
    title: "Laser Cutting Machine",
    image: "/images/machines/laser.jpg",
    description:
      "High-speed laser cutting machine for sheet metal processing with exceptional edge quality and accuracy.",
    specs: [
      "Laser Type: Fiber Laser",
      "Cutting Thickness: Up to 20 mm",
      "Positioning Accuracy: ±0.02 mm",
      "Automation: Auto Sheet Loader",
      "Application: Sheet Metal Processing",
    ],
  },

  "vertical-machining-center": {
    title: "Vertical Machining Center (VMC)",
    image: "/images/machines/vmc.jpg",
    description:
      "High-performance vertical machining center for multi-axis milling operations with superior rigidity.",
    specs: [
      "Axes: 3 / 4 / 5 Axis",
      "Spindle Speed: 15,000 RPM",
      "Tool Changer: 24 Tools",
      "Control: CNC Controller",
      "Application: Precision Components",
    ],
  },

  "injection-molding-machine": {
    title: "Injection Molding Machine",
    image: "/images/machines/molding.jpg",
    description:
      "Industrial injection molding machine optimized for high-volume plastic component manufacturing.",
    specs: [
      "Clamping Force: Up to 300 Tons",
      "Injection Pressure: High Precision",
      "Material Support: Thermoplastics",
      "Cycle Time: Optimized for Mass Production",
      "Operation: Automated",
    ],
  },

  "sheet-metal-bending-machine": {
    title: "Sheet Metal Bending Machine",
    image: "/images/machines/bending.jpg",
    description:
      "Precision bending machine for sheet metal forming with programmable bending accuracy.",
    specs: [
      "Bending Length: Up to 3,000 mm",
      "Control: CNC Back Gauge",
      "Accuracy: ±0.02 mm",
      "Application: Sheet Metal Fabrication",
      "Operation: Industrial Continuous",
    ],
  },
};

/* ================= PAGE PROPS ================= */
type PageProps = {
  params: Promise<{ slug: string }>;
};

/* ================= PAGE ================= */
export default async function MachineDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const machine = MACHINE_DATA[slug];

  if (!machine) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col
                      items-center justify-center px-6">
        <h1 className="text-3xl font-bold mb-6">Machine Not Found</h1>
        <Link href="/machines" className="text-blue-500 hover:underline">
          ← Back to Machines
        </Link>
      </div>
    );
  }

  return (
    <main className="bg-black text-white overflow-x-hidden">

      {/* ================= HERO ================= */}
      <section className="relative pt-28 sm:pt-32 md:pt-40 pb-16">
        <div
          aria-hidden
          className="absolute inset-0
                     bg-[radial-gradient(120%_80%_at_50%_0%,rgba(59,130,246,0.22),transparent_65%)]"
        />

        <div className="relative max-w-6xl mx-auto px-6">
          <p className="text-xs sm:text-sm tracking-[0.35em]
                        text-blue-500 mb-4 uppercase">
            Industrial Machine
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-6xl
                         font-serif font-semibold mb-8">
            {machine.title}
          </h1>
        </div>
      </section>

      {/* ================= IMAGE ================= */}
      <section className="max-w-6xl mx-auto px-6">
        <div
          className="relative w-full
                     h-[220px] sm:h-[300px] md:h-[420px]
                     rounded-3xl overflow-hidden
                     mb-14 shadow-2xl"
        >
          <Image
            src={machine.image}
            alt={machine.title}
            fill
            className="object-cover"
            priority
          />

          <div
            aria-hidden
            className="absolute inset-0
                       bg-gradient-to-t from-black/70 via-black/30 to-transparent"
          />
        </div>
      </section>

      {/* ================= DESCRIPTION ================= */}
      <section className="max-w-6xl mx-auto px-6 mb-20">
        <p className="text-gray-300 max-w-3xl
                      text-base sm:text-lg
                      leading-relaxed">
          {machine.description}
        </p>
      </section>

      {/* ================= SPECIFICATIONS ================= */}
      <section className="bg-[#0b0f14] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl
                         font-serif font-semibold mb-10">
            Technical Specifications
          </h2>

          <ul className="grid gap-4
                         sm:grid-cols-2
                         text-gray-300">
            {machine.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-start gap-3
                           bg-white/5 border border-white/10
                           rounded-xl p-4"
              >
                <span className="text-blue-500 mt-1">✔</span>
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= BACK LINK ================= */}
      <section className="py-20 text-center">
        <Link
          href="/machines"
          className="inline-flex items-center gap-2
                     text-blue-500 hover:text-blue-400
                     font-semibold transition"
        >
          ← Back to Machines
        </Link>
      </section>

    </main>
  );
}
