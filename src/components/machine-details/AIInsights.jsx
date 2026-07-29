import { motion } from "framer-motion";
import {
  Brain,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  Wrench,
  Lightbulb,
  CheckCircle2,
} from "lucide-react";

export default function AIInsights({ machine }) {
  if (!machine) return null;

  const health = machine.health ?? 0;
  const efficiency = machine.efficiency ?? 0;
  const risk = machine.aiRisk ?? "Low";

  const failureProbability =
    risk === "High"
      ? 72
      : risk === "Medium"
      ? 38
      : 11;

  const confidence =
    risk === "High"
      ? 91
      : risk === "Medium"
      ? 95
      : 98;

  const recommendations = [
    "Inspect spindle vibration during the next production cycle.",
    "Check lubrication system before scheduled maintenance.",
    "Monitor energy consumption for unexpected spikes.",
    "Run a full AI diagnostic after the next production batch.",
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-6">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-cyan-500/20 p-4">
            <Brain className="text-cyan-400" size={30} />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">
              ForgeAI Analysis
            </h2>

            <p className="mt-1 text-slate-300">
              AI-powered predictive maintenance and operational intelligence.
            </p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div
          whileHover={{ y: -5 }}
          className="rounded-3xl border border-slate-800 bg-slate-900 p-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-400">
              AI Health Score
            </span>

            <ShieldCheck
              className="text-emerald-400"
              size={22}
            />
          </div>

          <h2 className="mt-4 text-4xl font-bold text-white">
            {health}%
          </h2>

          <p className="mt-2 text-sm text-emerald-400">
            System operating normally
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="rounded-3xl border border-slate-800 bg-slate-900 p-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-400">
              Failure Probability
            </span>

            <AlertTriangle
              className="text-amber-400"
              size={22}
            />
          </div>

          <h2 className="mt-4 text-4xl font-bold text-white">
            {failureProbability}%
          </h2>

          <p className="mt-2 text-sm text-amber-400">
            Next 30 days
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -5 }}
          className="rounded-3xl border border-slate-800 bg-slate-900 p-6"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-400">
              AI Confidence
            </span>

            <TrendingUp
              className="text-cyan-400"
              size={22}
            />
          </div>

          <h2 className="mt-4 text-4xl font-bold text-white">
            {confidence}%
          </h2>

          <p className="mt-2 text-sm text-cyan-400">
            Prediction reliability
          </p>
        </motion.div>
      </div>

      {/* AI Summary */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center gap-3">
          <Lightbulb
            className="text-yellow-400"
            size={22}
          />

          <h3 className="text-lg font-semibold text-white">
            AI Operational Summary
          </h3>
        </div>

        <p className="mt-4 leading-7 text-slate-300">
          Machine performance remains stable with an operational
          efficiency of{" "}
          <strong>{efficiency}%</strong>.
          Current telemetry indicates no immediate risk of
          catastrophic failure. Predictive models recommend
          preventive maintenance before the next scheduled
          production cycle to maximise equipment lifespan and
          minimise downtime.
        </p>
      </div>

      {/* Recommendations */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-5 flex items-center gap-3">
          <Wrench
            className="text-cyan-400"
            size={22}
          />

          <h3 className="text-lg font-semibold text-white">
            Recommended Actions
          </h3>
        </div>

        <div className="space-y-4">
          {recommendations.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ x: 5 }}
              className="flex items-start gap-3 rounded-2xl bg-slate-950 p-4"
            >
              <CheckCircle2
                className="mt-1 text-emerald-400"
                size={18}
              />

              <span className="text-slate-300">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Copilot Message */}
      <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-6">
        <div className="flex items-center gap-3">
          <Brain
            className="text-emerald-400"
            size={22}
          />

          <h3 className="font-semibold text-emerald-400">
            ForgeAI Copilot
          </h3>
        </div>

        <p className="mt-4 leading-7 text-slate-300">
          Based on current telemetry and historical operating
          patterns, this machine is performing within acceptable
          industrial limits. Continue monitoring vibration and
          lubrication levels, and perform predictive maintenance
          before the next scheduled service interval to reduce
          unplanned downtime.
        </p>
      </div>
    </div>
  );
}