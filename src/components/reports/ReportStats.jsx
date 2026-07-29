import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  FileText,
  Sparkles,
  Download,
  CheckCircle2,
  Clock3,
  AlertTriangle,
} from "lucide-react";

const cards = [
  {
    key: "totalReports",
    title: "Total Reports",
    icon: FileText,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    key: "aiGenerated",
    title: "AI Generated",
    icon: Sparkles,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    key: "downloads",
    title: "Downloads",
    icon: Download,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    key: "averageConfidence",
    title: "AI Confidence",
    icon: CheckCircle2,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    suffix: "%",
  },
  {
    key: "scheduled",
    title: "Scheduled",
    icon: Clock3,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    key: "pendingReview",
    title: "Pending Review",
    icon: AlertTriangle,
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
];


console.log({
  FileText,
  Sparkles,
  Download,
  CheckCircle2,
  Clock3,
  AlertTriangle,
  CountUp,
});

export default function ReportStats({ stats }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.08,
            }}
            whileHover={{
              y: -5,
              scale: 1.02,
            }}
            className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl hover:border-cyan-500/40"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">
                  {card.title}
                </p>

                <h2 className="mt-3 text-4xl font-bold text-white">
                  {stats[card.key]}
                </h2>
              </div>

              <div
                className={`rounded-2xl p-4 ${card.bg}`}
              >
                <Icon
                  size={28}
                  className={card.color}
                />
              </div>
            </div>

            {/* Progress */}
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${Math.min(
                    Number(stats[card.key]),
                    100
                  )}%`,
                }}
                transition={{
                  duration: 1.2,
                  delay: index * 0.1,
                }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
              />
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Live analytics updated in real time
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}