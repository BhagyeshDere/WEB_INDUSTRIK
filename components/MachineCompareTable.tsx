"use client";

export default function MachineCompareTable() {
  const machines = [
    {
      name: "CNC Milling Machine",
      accuracy: "±0.01 mm",
      automation: "Semi / Full",
      capacity: "Medium",
      application: "Precision Parts",
    },
    {
      name: "CNC Turning Lathe",
      accuracy: "±0.02 mm",
      automation: "Semi",
      capacity: "Medium",
      application: "Cylindrical Parts",
    },
    {
      name: "VMC (Vertical Machining Center)",
      accuracy: "±0.008 mm",
      automation: "Full",
      capacity: "High",
      application: "Complex Components",
    },
    {
      name: "Laser Cutting Machine",
      accuracy: "±0.05 mm",
      automation: "Full",
      capacity: "High",
      application: "Sheet Metal Cutting",
    },
    {
      name: "Hydraulic Press",
      accuracy: "±0.1 mm",
      automation: "Semi",
      capacity: "Very High",
      application: "Forming & Pressing",
    },
    {
      name: "Robotic Arm System",
      accuracy: "±0.03 mm",
      automation: "Full",
      capacity: "High",
      application: "Automation & Handling",
    },
    {
      name: "Injection Molding Machine",
      accuracy: "±0.02 mm",
      automation: "Full",
      capacity: "Very High",
      application: "Plastic Components",
    },
    {
      name: "Sheet Metal Bending Machine",
      accuracy: "±0.05 mm",
      automation: "Semi",
      capacity: "High",
      application: "Metal Fabrication",
    },
  ];

  return (
    <div className="relative overflow-x-auto rounded-2xl
                    border border-white/10
                    bg-[#0b0f14]
                    shadow-2xl">

      {/* Mobile scroll hint */}
      <div className="md:hidden text-xs text-gray-400 px-4 py-3 border-b border-white/10">
        ← Swipe horizontally to compare machines →
      </div>

      <table className="min-w-[900px] w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 bg-black">
          <tr>
            {["Machine", "Accuracy", "Automation", "Capacity", "Application"].map(
              (head) => (
                <th
                  key={head}
                  className="px-6 py-4 text-xs uppercase tracking-widest
                             text-gray-300 border-b border-white/10
                             whitespace-nowrap"
                >
                  {head}
                </th>
              )
            )}
          </tr>
        </thead>

        <tbody>
          {machines.map((machine, index) => (
            <tr
              key={machine.name}
              className={`
                transition
                ${index % 2 === 0 ? "bg-white/5" : "bg-transparent"}
                hover:bg-blue-500/5
              `}
            >
              <td className="px-6 py-5 font-semibold text-white whitespace-nowrap">
                {machine.name}
              </td>

              <td className="px-6 py-5 text-gray-400 whitespace-nowrap">
                {machine.accuracy}
              </td>

              <td className="px-6 py-5 text-gray-400 whitespace-nowrap">
                {machine.automation}
              </td>

              <td className="px-6 py-5 text-gray-400 whitespace-nowrap">
                {machine.capacity}
              </td>

              <td className="px-6 py-5 text-gray-400 whitespace-nowrap">
                {machine.application}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
