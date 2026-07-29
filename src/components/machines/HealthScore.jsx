import { motion } from "framer-motion";
import {
  HeartPulse,
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react";

export default function HealthScore({ machines, stats }) {
  const healthy = machines.filter(
    (machine) => machine.health >= 90
  ).length;

  const warning = machines.filter(
    (machine) =>
      machine.health >= 70 && machine.health < 90
  ).length;

  const critical = machines.filter(
    (machine) => machine.health < 70
  ).length;

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-2xl bg-emerald-500/10 p-3">
            <HeartPulse
              size={24}
              className="text-emerald-400"
            />
          </div>

          <div>

            <h2 className="text-lg font-semibold text-white">
              Fleet Health
            </h2>

            <p className="text-sm text-slate-400">
              Overall machine health score
            </p>

          </div>

        </div>

        <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
          <TrendingUp size={15} />
          Stable
        </div>

      </div>

      {/* Circular Health Score */}
      <div className="mt-8 flex justify-center">

        <div className="relative flex h-44 w-44 items-center justify-center">

          <svg
            className="-rotate-90"
            width="176"
            height="176"
          >
            <circle
              cx="88"
              cy="88"
              r="74"
              stroke="#1e293b"
              strokeWidth="12"
              fill="none"
            />

            <motion.circle
              cx="88"
              cy="88"
              r="74"
              stroke="url(#gradient)"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={465}
              initial={{
                strokeDashoffset: 465,
              }}
              animate={{
                strokeDashoffset:
                  465 -
                  (465 * stats.averageHealth) / 100,
              }}
              transition={{
                duration: 1,
              }}
            />

            <defs>
              <linearGradient
                id="gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop
                  offset="0%"
                  stopColor="#10b981"
                />

                <stop
                  offset="50%"
                  stopColor="#06b6d4"
                />

                <stop
                  offset="100%"
                  stopColor="#3b82f6"
                />
              </linearGradient>
            </defs>

          </svg>

          <div className="absolute text-center">

            <h2 className="text-4xl font-bold text-white">
              {stats.averageHealth}%
            </h2>

            <p className="text-sm text-slate-400">
              Healthy
            </p>

          </div>

        </div>

      </div>

      {/* Machine Health Breakdown */}
      <div className="mt-8 space-y-4">

        <div className="flex items-center justify-between rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center gap-3">

            <CheckCircle2
              className="text-emerald-400"
              size={20}
            />

            <span className="text-slate-300">
              Healthy Machines
            </span>

          </div>

          <span className="font-semibold text-white">
            {healthy}
          </span>

        </div>

        <div className="flex items-center justify-between rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center gap-3">

            <AlertTriangle
              className="text-amber-400"
              size={20}
            />

            <span className="text-slate-300">
              Warning
            </span>

          </div>

          <span className="font-semibold text-white">
            {warning}
          </span>

        </div>

        <div className="flex items-center justify-between rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center gap-3">

            <XCircle
              className="text-red-400"
              size={20}
            />

            <span className="text-slate-300">
              Critical
            </span>

          </div>

          <span className="font-semibold text-white">
            {critical}
          </span>

        </div>

      </div>

      {/* AI Assessment */}
      <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">

        <h3 className="font-semibold text-emerald-400">
          AI Assessment
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-300">
          Fleet health remains stable with an overall score of{" "}
          <strong>{stats.averageHealth}%</strong>.
          Most machines are operating within optimal
          parameters. Predictive maintenance is recommended
          for assets with medium and high AI risk to minimise
          unexpected downtime.
        </p>

      </div>

    </div>
  );
}