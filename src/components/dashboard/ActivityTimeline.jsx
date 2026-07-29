import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  FileText,
  Wrench,
  Clock3,
} from "lucide-react";

const activities = [
  {
    id: 1,
    title: "Maintenance Completed",
    description: "Machine A preventive maintenance completed successfully.",
    time: "5 min ago",
    icon: CheckCircle2,
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    id: 2,
    title: "AI Alert Generated",
    description: "Machine B vibration exceeded the safe threshold.",
    time: "18 min ago",
    icon: AlertTriangle,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    id: 3,
    title: "Inspection Report",
    description: "Daily inspection report generated automatically.",
    time: "1 hour ago",
    icon: FileText,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    id: 4,
    title: "Machine Installed",
    description: "Packaging Line 02 added to the production floor.",
    time: "3 hours ago",
    icon: Wrench,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

export default function ActivityTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 25 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Recent Activity
          </h2>

          <p className="text-sm text-slate-400">
            Live operational timeline
          </p>
        </div>

        <Clock3 className="text-slate-500" size={22} />
      </div>

      {/* Timeline */}
      <div className="relative space-y-6">

        {/* Vertical Line */}
        <div className="absolute left-5 top-2 h-full w-px bg-slate-700" />

        {activities.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.id}
              whileHover={{
                x: 6,
              }}
              className="relative flex gap-4"
            >
              {/* Icon */}
              <div
                className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full ${item.bg}`}
              >
                <Icon
                  size={18}
                  className={item.color}
                />
              </div>

              {/* Content */}
              <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-950 p-4 transition hover:border-blue-500">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white">
                    {item.title}
                  </h3>

                  <span className="text-xs text-slate-500">
                    {item.time}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Footer */}
      <button className="mt-8 w-full rounded-xl border border-slate-700 py-3 font-medium text-slate-300 transition hover:border-blue-500 hover:text-white">
        View Full Activity Log
      </button>
    </motion.div>
  );
}