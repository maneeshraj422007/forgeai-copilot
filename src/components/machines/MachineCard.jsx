import { motion } from "framer-motion";
import {
  Activity,
  Thermometer,
  Gauge,
  Zap,
  Droplets,
  Cpu,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";

const statusStyles = {
  Running: {
    dot: "bg-emerald-500",
    badge: "bg-emerald-500/10 text-emerald-400",
  },
  Warning: {
    dot: "bg-amber-500",
    badge: "bg-amber-500/10 text-amber-400",
  },
  Maintenance: {
    dot: "bg-blue-500",
    badge: "bg-blue-500/10 text-blue-400",
  },
  Offline: {
    dot: "bg-red-500",
    badge: "bg-red-500/10 text-red-400",
  },
};

const riskStyles = {
  Low: "bg-emerald-500/10 text-emerald-400",
  Medium: "bg-amber-500/10 text-amber-400",
  High: "bg-red-500/10 text-red-400",
};

export default function MachineCard({
  machine,
  onViewDetails,
}) {
  const status =
    statusStyles[machine.status] ||
    statusStyles.Offline;

  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.01,
      }}
      transition={{ duration: 0.2 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl hover:border-cyan-500/40"
    >
      {/* Header */}
      <div className="flex items-start justify-between">

        <div>

          <div className="flex items-center gap-3">

            <div
              className={`h-3 w-3 rounded-full ${status.dot} animate-pulse`}
            />

            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${status.badge}`}
            >
              {machine.status}
            </span>

          </div>

          <h2 className="mt-4 text-xl font-semibold text-white">
            {machine.name}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {machine.machineId}
          </p>

          <p className="text-sm text-slate-500">
            {machine.location}
          </p>

        </div>

        <div
          className={`rounded-full px-3 py-2 text-xs font-semibold ${
            riskStyles[machine.aiRisk]
          }`}
        >
          AI Risk • {machine.aiRisk}
        </div>

      </div>

      {/* Health */}
      <div className="mt-8">

        <div className="mb-2 flex justify-between">

          <span className="text-sm text-slate-400">
            Machine Health
          </span>

          <span className="font-semibold text-white">
            {machine.health}%
          </span>

        </div>

        <div className="h-3 rounded-full bg-slate-800">

          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500"
            style={{
              width: `${machine.health}%`,
            }}
          />

        </div>

      </div>

      {/* Sensors */}
      <div className="mt-8 grid grid-cols-2 gap-4">

        <div className="rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center gap-2 text-slate-400">
            <Thermometer size={17} />
            Temperature
          </div>

          <p className="mt-3 text-2xl font-bold text-white">
            {machine.temperature}°C
          </p>

        </div>

        <div className="rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center gap-2 text-slate-400">
            <Gauge size={17} />
            Pressure
          </div>

          <p className="mt-3 text-2xl font-bold text-white">
            {machine.pressure} bar
          </p>

        </div>

        <div className="rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center gap-2 text-slate-400">
            <Activity size={17} />
            RPM
          </div>

          <p className="mt-3 text-2xl font-bold text-white">
            {machine.rpm}
          </p>

        </div>

        <div className="rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center gap-2 text-slate-400">
            <Zap size={17} />
            Energy
          </div>

          <p className="mt-3 text-2xl font-bold text-white">
            {machine.energy} kWh
          </p>

        </div>

      </div>

      {/* Bottom KPIs */}
      <div className="mt-8 grid grid-cols-3 gap-4">

        <div className="rounded-xl bg-slate-950 p-3 text-center">

          <Droplets
            size={18}
            className="mx-auto text-cyan-400"
          />

          <p className="mt-2 text-xs text-slate-400">
            Oil
          </p>

          <p className="font-semibold text-white">
            {machine.oilLevel}%
          </p>

        </div>

        <div className="rounded-xl bg-slate-950 p-3 text-center">

          <Cpu
            size={18}
            className="mx-auto text-violet-400"
          />

          <p className="mt-2 text-xs text-slate-400">
            Efficiency
          </p>

          <p className="font-semibold text-white">
            {machine.efficiency}%
          </p>

        </div>

        <div className="rounded-xl bg-slate-950 p-3 text-center">

          <ShieldCheck
            size={18}
            className="mx-auto text-emerald-400"
          />

          <p className="mt-2 text-xs text-slate-400">
            Uptime
          </p>

          <p className="font-semibold text-white">
            {machine.uptime}
          </p>

        </div>

      </div>

      {/* Footer */}
      <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-6">

        <div>
          <p className="text-xs text-slate-500">
            Maintenance Due
          </p>

          <p className="font-medium text-white">
            {machine.maintenanceDue}
          </p>

        </div>

        <button
          onClick={() =>
            onViewDetails?.(machine)
          }
          className="flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-3 font-medium text-white transition hover:bg-cyan-500"
        >
          View Details
          <ChevronRight size={18} />
        </button>

      </div>
    </motion.div>
  );
}