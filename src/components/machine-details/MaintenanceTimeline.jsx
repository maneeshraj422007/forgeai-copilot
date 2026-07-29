import { motion } from "framer-motion";
import {
  Calendar,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  Clock3,
  User,
} from "lucide-react";

const statusStyles = {
  Completed: {
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  Scheduled: {
    icon: Calendar,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  Overdue: {
    icon: AlertTriangle,
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  "In Progress": {
    icon: Clock3,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
};

export default function MaintenanceTimeline({
  timeline = [],
}) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-2xl bg-cyan-500/10 p-3">
          <Wrench
            size={24}
            className="text-cyan-400"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            Maintenance Timeline
          </h2>

          <p className="text-sm text-slate-400">
            Service history and upcoming maintenance
          </p>
        </div>
      </div>

      {timeline.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 py-16 text-center">
          <p className="text-slate-400">
            No maintenance records available.
          </p>
        </div>
      ) : (
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-5 top-2 h-full w-0.5 bg-slate-700" />

          <div className="space-y-8">
            {timeline.map((item, index) => {
              const status =
                statusStyles[item.status] ??
                statusStyles.Completed;

              const Icon = status.icon;

              return (
                <motion.div
                  key={index}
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
                  className="relative flex gap-6"
                >
                  {/* Timeline Icon */}
                  <div
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full ${status.bg}`}
                  >
                    <Icon
                      size={18}
                      className={status.color}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 rounded-2xl border border-slate-800 bg-slate-950 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm text-slate-400">
                          {item.description}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-sm font-medium ${status.bg} ${status.color}`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-3">
                      <div className="flex items-center gap-2 text-slate-300">
                        <Calendar
                          size={16}
                          className="text-cyan-400"
                        />

                        {item.date}
                      </div>

                      <div className="flex items-center gap-2 text-slate-300">
                        <User
                          size={16}
                          className="text-cyan-400"
                        />

                        {item.technician}
                      </div>

                      <div className="flex items-center gap-2 text-slate-300">
                        <Clock3
                          size={16}
                          className="text-cyan-400"
                        />

                        {item.duration}
                      </div>
                    </div>

                    {item.notes && (
                      <div className="mt-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-4">
                        <p className="text-sm leading-6 text-slate-300">
                          {item.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}