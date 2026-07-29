import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
} from "lucide-react";

const colorMap = {
  blue: {
    border: "border-blue-500/20",
    bg: "from-blue-500/15 to-blue-600/5",
    icon: "bg-blue-500/15 text-blue-400",
    glow: "shadow-blue-500/10",
    accent: "text-blue-400",
  },
  green: {
    border: "border-emerald-500/20",
    bg: "from-emerald-500/15 to-emerald-600/5",
    icon: "bg-emerald-500/15 text-emerald-400",
    glow: "shadow-emerald-500/10",
    accent: "text-emerald-400",
  },
  orange: {
    border: "border-amber-500/20",
    bg: "from-amber-500/15 to-amber-600/5",
    icon: "bg-amber-500/15 text-amber-400",
    glow: "shadow-amber-500/10",
    accent: "text-amber-400",
  },
  red: {
    border: "border-red-500/20",
    bg: "from-red-500/15 to-red-600/5",
    icon: "bg-red-500/15 text-red-400",
    glow: "shadow-red-500/10",
    accent: "text-red-400",
  },
};

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color = "blue",
}) {
  const theme = colorMap[color] || colorMap.blue;

  const isPercentage = value.includes("%");
  const numericValue = parseFloat(value);
  const isPositive = change.startsWith("+");

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{ duration: 0.35 }}
      className={`
        relative overflow-hidden rounded-3xl
        border ${theme.border}
        bg-gradient-to-br ${theme.bg}
        backdrop-blur-xl
        p-6
        shadow-xl ${theme.glow}
      `}
    >
      {/* Decorative Glow */}
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/5 blur-3xl" />

      {/* Header */}
      <div className="relative flex items-center justify-between">
        <div
          className={`rounded-2xl p-4 ${theme.icon}`}
        >
          <Icon size={26} />
        </div>

        <div
          className={`flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold ${
            isPositive
              ? "bg-emerald-500/15 text-emerald-400"
              : "bg-red-500/15 text-red-400"
          }`}
        >
          {isPositive ? (
            <ArrowUpRight size={15} />
          ) : (
            <ArrowDownRight size={15} />
          )}

          {change}
        </div>
      </div>

      {/* Value */}
      <div className="relative mt-8">
        <h3 className="text-sm uppercase tracking-wider text-slate-400">
          {title}
        </h3>

        <div className="mt-2 flex items-end gap-2">
          <span className="text-4xl font-bold text-white">
            {numericValue}
            {isPercentage && "%"}
          </span>

          <TrendingUp
            className={`${theme.accent} mb-2`}
            size={18}
          />
        </div>
      </div>

      {/* Mini Sparkline */}
      <div className="relative mt-6">
        <svg
          viewBox="0 0 180 45"
          className="h-12 w-full"
          preserveAspectRatio="none"
        >
          <polyline
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className={theme.accent}
            points="
              0,34
              25,28
              50,31
              75,22
              100,26
              125,14
              150,17
              180,8
            "
          />
        </svg>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between text-sm">
        <span className="text-slate-500">
          Updated just now
        </span>

        <button
          className={`font-medium ${theme.accent} transition hover:opacity-80`}
        >
          Details →
        </button>
      </div>
    </motion.div>
  );
}