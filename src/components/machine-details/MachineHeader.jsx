import { motion } from "framer-motion";
import {
  ArrowLeft,
  Activity,
  MapPin,
  Factory,
  ShieldCheck,
  AlertTriangle,
  CalendarClock,
  Wrench,
  Download,
  Cpu,
} from "lucide-react";

const statusStyles = {
  Running: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    dot: "bg-emerald-500",
  },
  Warning: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    dot: "bg-amber-500",
  },
  Maintenance: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    dot: "bg-blue-500",
  },
  Offline: {
    bg: "bg-red-500/10",
    text: "text-red-400",
    dot: "bg-red-500",
  },
};

const riskStyles = {
  Low: "bg-emerald-500/10 text-emerald-400",
  Medium: "bg-amber-500/10 text-amber-400",
  High: "bg-red-500/10 text-red-400",
};

export default function MachineHeader({
  machine,
  onBack,
}) {
  const status =
    statusStyles[machine.status] ||
    statusStyles.Offline;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between border-b border-slate-800 px-8 py-5">

        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2 text-slate-300 transition hover:bg-slate-700"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="flex flex-wrap gap-3">

          <button className="flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2 font-medium text-white transition hover:bg-cyan-500">
            <Cpu size={18} />
            Run Diagnostics
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2 font-medium text-white transition hover:bg-amber-500">
            <Wrench size={18} />
            Schedule Maintenance
          </button>

          <button className="flex items-center gap-2 rounded-xl bg-slate-800 px-5 py-2 text-white transition hover:bg-slate-700">
            <Download size={18} />
            Export Report
          </button>

        </div>

      </div>

      {/* Main Header */}
      <div className="grid gap-8 px-8 py-8 lg:grid-cols-3">

        {/* Left */}
        <div className="lg:col-span-2">

          <div className="flex items-center gap-3">

            <div
              className={`h-3 w-3 rounded-full ${status.dot} animate-pulse`}
            />

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${status.bg} ${status.text}`}
            >
              {machine.status}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                riskStyles[machine.aiRisk]
              }`}
            >
              AI Risk • {machine.aiRisk}
            </span>

          </div>

          <h1 className="mt-5 text-4xl font-bold text-white">
            {machine.name}
          </h1>

          <p className="mt-2 text-slate-400">
            Machine ID: {machine.machineId}
          </p>

          <div className="mt-6 flex flex-wrap gap-6">

            <div className="flex items-center gap-2 text-slate-300">
              <Factory
                size={18}
                className="text-cyan-400"
              />
              {machine.line}
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <MapPin
                size={18}
                className="text-cyan-400"
              />
              {machine.location}
            </div>

            <div className="flex items-center gap-2 text-slate-300">
              <Activity
                size={18}
                className="text-cyan-400"
              />
              {machine.type}
            </div>

          </div>

        </div>

        {/* Right KPI Cards */}
        <div className="grid gap-4">

          {/* Health */}
          <div className="rounded-2xl bg-slate-950 p-5">

            <div className="flex items-center justify-between">

              <span className="text-slate-400">
                Health Score
              </span>

              <ShieldCheck
                className="text-emerald-400"
                size={18}
              />

            </div>

            <h2 className="mt-3 text-4xl font-bold text-white">
              {machine.health}%
            </h2>

            <div className="mt-4 h-2 rounded-full bg-slate-800">

              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: `${machine.health}%`,
                }}
                transition={{
                  duration: 1,
                }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
              />

            </div>

          </div>

          {/* Maintenance */}
          <div className="rounded-2xl bg-slate-950 p-5">

            <div className="flex items-center gap-2">

              <CalendarClock
                className="text-amber-400"
                size={18}
              />

              <span className="text-slate-400">
                Maintenance
              </span>

            </div>

            <div className="mt-4 space-y-2 text-sm">

              <div className="flex justify-between">

                <span className="text-slate-500">
                  Last
                </span>

                <span className="text-white">
                  {machine.lastMaintenance}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-500">
                  Next
                </span>

                <span className="text-white">
                  {machine.nextMaintenance}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-slate-500">
                  Due
                </span>

                <span className="font-medium text-amber-400">
                  {machine.maintenanceDue}
                </span>

              </div>

            </div>

          </div>

          {/* AI Status */}
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">

            <div className="flex items-center gap-2">

              <AlertTriangle
                size={18}
                className="text-cyan-400"
              />

              <span className="font-medium text-cyan-400">
                AI Recommendation
              </span>

            </div>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Predictive analytics indicate this machine is
              operating normally. Continue monitoring vibration
              and schedule preventive maintenance before the next
              production cycle.
            </p>

          </div>

        </div>

      </div>
    </motion.div>
  );
}