import { motion } from "framer-motion";
import {
  Sparkles,
  Activity,
  ShieldCheck,
  Cpu,
  ArrowRight,
} from "lucide-react";

export default function DashboardHeader() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-8"
    >
      {/* Background Glow */}
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />
      <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="relative flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between">

        {/* Left */}
        <div className="max-w-3xl">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
            <Sparkles size={16} />
            ForgeAI Executive Summary
          </div>

          <h1 className="text-4xl font-bold leading-tight text-white">
            Good Morning, Admin 👋
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            Your factory is operating normally with
            <span className="font-semibold text-white"> 97.4% efficiency</span>.
            AI has identified
            <span className="font-semibold text-amber-400"> 1 critical</span>
            and
            <span className="font-semibold text-blue-400"> 4 recommended</span>
            maintenance actions for today.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500">
              Ask ForgeAI
              <ArrowRight size={18} />
            </button>

            <button className="rounded-xl border border-slate-700 px-6 py-3 font-medium text-slate-300 transition hover:border-blue-500 hover:text-white">
              View Full Report
            </button>

          </div>
        </div>

        {/* Right */}
        <div className="grid gap-4 sm:grid-cols-3 xl:w-[520px]">

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 backdrop-blur">
            <Activity className="mb-3 text-emerald-400" size={24} />

            <p className="text-sm text-slate-400">
              Production
            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">
              1.2M
            </h2>

            <span className="text-sm text-emerald-400">
              +8.3% Today
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 backdrop-blur">
            <ShieldCheck className="mb-3 text-blue-400" size={24} />

            <p className="text-sm text-slate-400">
              System Health
            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">
              97.4%
            </h2>

            <span className="text-sm text-blue-400">
              Excellent
            </span>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 backdrop-blur">
            <Cpu className="mb-3 text-amber-400" size={24} />

            <p className="text-sm text-slate-400">
              AI Tasks
            </p>

            <h2 className="mt-2 text-3xl font-bold text-white">
              18
            </h2>

            <span className="text-sm text-amber-400">
              Pending Review
            </span>
          </div>

        </div>

      </div>
    </motion.section>
  );
}