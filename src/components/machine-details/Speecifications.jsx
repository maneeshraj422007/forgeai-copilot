import {
  Factory,
  Cpu,
  Hash,
  Calendar,
  Zap,
  Clock3,
  Thermometer,
  Wifi,
} from "lucide-react";

export default function Specifications({ machine }) {
  if (!machine) return null;

  const specs = [
    {
      icon: Factory,
      label: "Manufacturer",
      value: machine.manufacturer ?? "N/A",
    },
    {
      icon: Cpu,
      label: "Model",
      value: machine.model ?? "N/A",
    },
    {
      icon: Hash,
      label: "Machine ID",
      value: machine.machineId ?? "N/A",
    },
    {
      icon: Calendar,
      label: "Installation Date",
      value: machine.installationDate ?? "12 Jan 2024",
    },
    {
      icon: Zap,
      label: "Rated Power",
      value: machine.ratedPower ?? "15 kW",
    },
    {
      icon: Clock3,
      label: "Operating Hours",
      value: machine.runtime ?? "0 hrs",
    },
    {
      icon: Thermometer,
      label: "Operating Range",
      value: machine.operatingRange ?? "20°C - 60°C",
    },
    {
      icon: Wifi,
      label: "Network Status",
      value: machine.connected ? "Connected" : "Offline",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          Technical Specifications
        </h2>

        <p className="mt-1 text-slate-400">
          Static information and hardware details
        </p>
      </div>

      {/* Specification Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {specs.map((spec) => {
          const Icon = spec.icon;

          return (
            <div
              key={spec.label}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-5 transition hover:border-cyan-500/30"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-cyan-500/10 p-3">
                  <Icon
                    size={22}
                    className="text-cyan-400"
                  />
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    {spec.label}
                  </p>

                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {spec.value}
                  </h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">
        <h3 className="font-semibold text-cyan-400">
          Engineering Notes
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-300">
          This machine is registered in the ForgeAI asset database.
          Hardware specifications and operational limits are used by
          the predictive maintenance engine to improve anomaly
          detection and maintenance scheduling.
        </p>
      </div>
    </div>
  );
}