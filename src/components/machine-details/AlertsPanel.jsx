import { motion } from "framer-motion";
import {
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle2,
  Clock3,
  User,
} from "lucide-react";

const severityConfig = {
  Critical: {
    icon: AlertTriangle,
    badge: "bg-red-500/10 text-red-400",
    border: "border-red-500/30",
    iconBg: "bg-red-500/10",
  },
  Warning: {
    icon: AlertCircle,
    badge: "bg-amber-500/10 text-amber-400",
    border: "border-amber-500/30",
    iconBg: "bg-amber-500/10",
  },
  Info: {
    icon: Info,
    badge: "bg-cyan-500/10 text-cyan-400",
    border: "border-cyan-500/30",
    iconBg: "bg-cyan-500/10",
  },
  Resolved: {
    icon: CheckCircle2,
    badge: "bg-emerald-500/10 text-emerald-400",
    border: "border-emerald-500/30",
    iconBg: "bg-emerald-500/10",
  },
};

const defaultAlerts = [
  {
    title: "Temperature approaching threshold",
    severity: "Warning",
    timestamp: "Today • 13:45",
    assignedTo: "Maintenance Team",
    recommendation:
      "Monitor cooling performance during the next production cycle.",
  },
  {
    title: "Routine maintenance completed",
    severity: "Resolved",
    timestamp: "Yesterday • 16:20",
    assignedTo: "John Smith",
    recommendation:
      "No further action required.",
  },
  {
    title: "Energy consumption within expected range",
    severity: "Info",
    timestamp: "Today • 09:30",
    assignedTo: "ForgeAI",
    recommendation:
      "Continue normal operation.",
  },
];

export default function AlertsPanel({
  alerts = defaultAlerts,
}) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">
          Alerts & Notifications
        </h2>

        <p className="mt-1 text-slate-400">
          Live operational events and AI recommendations
        </p>
      </div>

      {alerts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 py-14 text-center">
          <CheckCircle2
            className="mx-auto mb-4 text-emerald-400"
            size={40}
          />

          <h3 className="text-lg font-semibold text-white">
            No Active Alerts
          </h3>

          <p className="mt-2 text-slate-400">
            Everything is operating normally.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {alerts.map((alert, index) => {
            const config =
              severityConfig[alert.severity] ??
              severityConfig.Info;

            const Icon = config.icon;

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
                whileHover={{
                  x: 5,
                }}
                className={`rounded-2xl border ${config.border} bg-slate-950 p-5`}
              >
                {/* Top */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`rounded-xl p-3 ${config.iconBg}`}
                    >
                      <Icon
                        size={22}
                        className={config.badge.split(" ")[1]}
                      />
                    </div>

                    <div>
                      <h3 className="font-semibold text-white">
                        {alert.title}
                      </h3>

                      <div className="mt-2 flex flex-wrap gap-4 text-sm text-slate-400">
                        <div className="flex items-center gap-2">
                          <Clock3 size={15} />
                          {alert.timestamp}
                        </div>

                        <div className="flex items-center gap-2">
                          <User size={15} />
                          {alert.assignedTo}
                        </div>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-sm font-medium ${config.badge}`}
                  >
                    {alert.severity}
                  </span>
                </div>

                {/* Recommendation */}
                <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900 p-4">
                  <p className="text-sm leading-6 text-slate-300">
                    {alert.recommendation}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}