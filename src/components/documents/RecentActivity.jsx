import { motion } from "framer-motion";
import {
  Upload,
  Brain,
  FilePenLine,
  Trash2,
  CheckCircle2,
  Clock3,
} from "lucide-react";

const activityIcons = {
  upload: {
    icon: Upload,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  indexed: {
    icon: Brain,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  updated: {
    icon: FilePenLine,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  deleted: {
    icon: Trash2,
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  completed: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
};

export default function RecentActivity({ activities }) {
  const getActivityType = (action) => {
    const text = action.toLowerCase();

    if (text.includes("upload")) return "upload";
    if (text.includes("index")) return "indexed";
    if (text.includes("update")) return "updated";
    if (text.includes("delete")) return "deleted";

    return "completed";
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-xl font-semibold text-white">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Latest actions across your document workspace
          </p>
        </div>

        <div className="rounded-full bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
          Live
        </div>

      </div>

      {/* Timeline */}
      <div className="space-y-6">

        {activities.map((activity, index) => {
          const type = getActivityType(activity.action);
          const config = activityIcons[type];
          const Icon = config.icon;

          return (
            <motion.div
              key={activity.id}
              initial={{
                opacity: 0,
                x: -15,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: index * 0.08,
              }}
              className="relative flex gap-4"
            >
              {/* Timeline Line */}
              {index !== activities.length - 1 && (
                <div className="absolute left-[23px] top-12 h-full w-px bg-slate-700" />
              )}

              {/* Icon */}
              <div
                className={`z-10 flex h-12 w-12 items-center justify-center rounded-2xl ${config.bg}`}
              >
                <Icon
                  size={20}
                  className={config.color}
                />
              </div>

              {/* Content */}
              <div className="flex-1 rounded-2xl bg-slate-950 p-4">

                <div className="flex items-center justify-between">

                  <h3 className="font-medium text-white">
                    {activity.action}
                  </h3>

                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Clock3 size={13} />
                    {activity.time}
                  </div>

                </div>

                <p className="mt-2 text-sm text-slate-400">
                  Performed by{" "}
                  <span className="font-medium text-slate-200">
                    {activity.user}
                  </span>
                </p>

              </div>

            </motion.div>
          );
        })}

      </div>

    </div>
  );
}