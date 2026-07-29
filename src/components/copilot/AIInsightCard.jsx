import { motion } from "framer-motion";
import {
  AlertTriangle,
  ShieldCheck,
  Activity,
  Wrench,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

export default function AIInsightCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-slate-900 to-slate-950 p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-blue-500/10 p-3">
            <Activity
              className="text-blue-400"
              size={22}
            />
          </div>

          <div>

            <h2 className="text-lg font-semibold text-white">
              AI Factory Analysis
            </h2>

            <p className="text-sm text-slate-400">
              Generated just now
            </p>

          </div>

        </div>

        <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
          Confidence 96%
        </span>

      </div>

      {/* Summary */}
      <div className="mt-6 rounded-2xl bg-slate-950 p-5">

        <p className="leading-7 text-slate-300">
          ForgeAI analysed recent vibration, runtime and maintenance
          history for <strong className="text-white">Machine B</strong>.
          A potential bearing degradation pattern has been detected.
        </p>

      </div>

      {/* KPI Grid */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">

        <div className="rounded-2xl bg-slate-900 p-5">

          <AlertTriangle
            className="mb-3 text-red-400"
            size={24}
          />

          <p className="text-sm text-slate-400">
            Failure Risk
          </p>

          <h3 className="mt-2 text-3xl font-bold text-red-400">
            92%
          </h3>

        </div>

        <div className="rounded-2xl bg-slate-900 p-5">

          <TrendingUp
            className="mb-3 text-amber-400"
            size={24}
          />

          <p className="text-sm text-slate-400">
            Trend
          </p>

          <h3 className="mt-2 text-xl font-semibold text-white">
            Increasing
          </h3>

        </div>

        <div className="rounded-2xl bg-slate-900 p-5">

          <ShieldCheck
            className="mb-3 text-emerald-400"
            size={24}
          />

          <p className="text-sm text-slate-400">
            Machine Health
          </p>

          <h3 className="mt-2 text-xl font-semibold text-emerald-400">
            Stable
          </h3>

        </div>

      </div>

      {/* Recommendations */}
      <div className="mt-7">

        <h3 className="mb-4 text-lg font-semibold text-white">
          AI Recommendations
        </h3>

        <div className="space-y-3">

          {[
            "Inspect the bearing assembly within 48 hours.",
            "Reduce machine load by approximately 15% until inspection.",
            "Monitor vibration every 30 minutes.",
            "Generate a preventive maintenance work order.",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl bg-slate-900 p-4"
            >
              <ChevronRight
                className="text-blue-400"
                size={18}
              />

              <span className="text-slate-300">
                {item}
              </span>

            </div>
          ))}

        </div>

      </div>

      {/* Actions */}
      <div className="mt-7 flex flex-wrap gap-3">

        <button className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-500">
          Generate Report
        </button>

        <button className="rounded-xl border border-slate-700 px-5 py-3 text-slate-300 transition hover:border-blue-500">
          Export PDF
        </button>

        <button className="flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-slate-300 transition hover:border-blue-500">
          <Wrench size={18} />
          Schedule Maintenance
        </button>

      </div>

    </motion.div>
  );
}