import { motion } from "framer-motion";
import {
  Brain,
  TrendingUp,
  ShieldAlert,
  Lightbulb,
  Target,
  Sparkles,
} from "lucide-react";

const colors = {
  emerald: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    progress: "bg-emerald-500",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    progress: "bg-cyan-500",
  },
  amber: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    progress: "bg-amber-500",
  },
};

const icons = {
  "Maintenance Risk": ShieldAlert,
  "Production Trend": TrendingUp,
  "Energy Optimization": Lightbulb,
};

export default function AIReportInsights({ insights }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
            <Brain className="text-cyan-400" size={22} />
            AI Executive Insights
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Generated from recent factory reports and AI analysis.
          </p>
        </div>

        <div className="rounded-full bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          <Sparkles size={16} className="inline mr-1" />
          ForgeAI
        </div>

      </div>

      {/* AI Confidence */}
      <div className="mt-8 rounded-2xl bg-slate-950 p-5">

        <div className="mb-3 flex items-center justify-between">

          <div className="flex items-center gap-2">
            <Target size={18} className="text-cyan-400" />
            <span className="text-white font-medium">
              AI Confidence
            </span>
          </div>

          <span className="text-emerald-400 font-bold">
            97%
          </span>

        </div>

        <div className="h-3 rounded-full bg-slate-800">

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "97%" }}
            transition={{ duration: 1.2 }}
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
          />

        </div>

      </div>

      {/* Insight Cards */}
      <div className="mt-8 space-y-5">

        {insights.map((item) => {
          const Icon = icons[item.title] || Brain;
          const style = colors[item.color];

          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.01 }}
              className="rounded-2xl bg-slate-950 p-5"
            >
              <div className="flex items-start justify-between">

                <div className="flex gap-4">

                  <div
                    className={`rounded-xl p-3 ${style.bg}`}
                  >
                    <Icon
                      size={22}
                      className={style.text}
                    />
                  </div>

                  <div>

                    <h3 className="font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {item.description}
                    </p>

                  </div>

                </div>

                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${style.bg} ${style.text}`}
                >
                  {item.value}
                </span>

              </div>
            </motion.div>
          );
        })}

      </div>

      {/* AI Recommendation */}
      <div className="mt-8 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-5">

        <h3 className="text-lg font-semibold text-cyan-300">
          AI Recommendation
        </h3>

        <p className="mt-3 leading-7 text-slate-300">
          Increase preventive maintenance frequency for high-load
          hydraulic equipment. Based on current trends, this is
          expected to reduce unexpected downtime by approximately
          <span className="font-semibold text-cyan-400">
            {" "}18%
          </span>{" "}
          while improving overall production efficiency.
        </p>

      </div>

    </motion.div>
  );
}