import { motion } from "framer-motion";
import {
  FilePlus2,
  Download,
  CalendarClock,
  Eye,
  User,
  Clock3,
} from "lucide-react";

const actionIcons = {
  Generated: FilePlus2,
  Downloaded: Download,
  Scheduled: CalendarClock,
  Reviewed: Eye,
};

const actionColors = {
  Generated: "bg-cyan-500/10 text-cyan-400",
  Downloaded: "bg-emerald-500/10 text-emerald-400",
  Scheduled: "bg-blue-500/10 text-blue-400",
  Reviewed: "bg-amber-500/10 text-amber-400",
};

export default function RecentReports({ activities }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Recent Report Activity
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Latest report generation, downloads, and reviews.
          </p>
        </div>

        <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
          Live Activity
        </span>
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {activities.map((activity, index) => {
          const action =
            activity.action.split(" ")[0];

          const Icon =
            actionIcons[action] || FilePlus2;

          const color =
            actionColors[action] ||
            "bg-slate-700 text-white";

          return (
            <motion.div
              key={activity.id}
              initial={{
                opacity: 0,
                x: -20,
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
              {index !==
                activities.length - 1 && (
                <div className="absolute left-6 top-14 h-full w-px bg-slate-700" />
              )}

              {/* Icon */}
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full ${color}`}
              >
                <Icon size={20} />
              </div>

              {/* Content */}
              <div className="flex-1 rounded-2xl bg-slate-950 p-5">

                <div className="flex items-start justify-between">

                  <div>

                    <h3 className="font-medium text-white">
                      {activity.action}
                    </h3>

                    <div className="mt-3 flex flex-wrap gap-5 text-sm text-slate-400">

                      <div className="flex items-center gap-2">
                        <User size={15} />
                        {activity.user}
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock3 size={15} />
                        {activity.time}
                      </div>

                    </div>

                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${color}`}
                  >
                    {action}
                  </span>

                </div>

              </div>

            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}