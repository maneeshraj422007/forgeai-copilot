import { motion } from "framer-motion";
import {
  Sparkles,
  TriangleAlert,
  FileText,
  ChevronRight,
} from "lucide-react";

export default function InsightCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -3 }}
      className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-slate-900 to-slate-950 p-6 shadow-lg"
    >
      {/* Glow */}
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Header */}
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-500/20 p-3">
            <Sparkles className="text-blue-400" size={22} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              AI Recommendation
            </h2>

            <p className="text-sm text-slate-400">
              Generated 2 minutes ago
            </p>
          </div>
        </div>

        <span className="rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-400">
          HIGH PRIORITY
        </span>
      </div>

      {/* Recommendation */}
      <div className="relative mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
        <div className="mb-4 flex items-center gap-2">
          <TriangleAlert
            size={18}
            className="text-orange-400"
          />

          <h3 className="font-semibold text-white">
            Machine B - Predictive Alert
          </h3>
        </div>

        <p className="leading-7 text-slate-300">
          Our AI detected a continuous increase in vibration
          levels for <span className="font-semibold text-white">
          Machine B
          </span> over the last
          <span className="font-semibold text-blue-400">
            {" "}7 days
          </span>.
          Historical maintenance data suggests a possible
          bearing failure if maintenance is delayed.
        </p>

        {/* Confidence */}
        <div className="mt-6">
          <div className="mb-2 flex justify-between">
            <span className="text-sm text-slate-400">
              Prediction Confidence
            </span>

            <span className="font-semibold text-blue-400">
              96%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-blue-500"
              style={{ width: "96%" }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-medium transition hover:bg-blue-500">
            <FileText size={18} />

            Generate Report
          </button>

          <button className="flex items-center justify-center rounded-xl border border-slate-700 px-4 transition hover:border-blue-500">
            <ChevronRight />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="relative mt-6 rounded-2xl bg-slate-900 p-4">
        <p className="text-sm text-slate-400">
          Suggested Next Action
        </p>

        <h3 className="mt-2 text-white">
          Schedule preventive maintenance within
          <span className="font-semibold text-blue-400">
            {" "}48 hours
          </span>
          {" "}to avoid unexpected downtime.
        </h3>
      </div>
    </motion.div>
  );
}