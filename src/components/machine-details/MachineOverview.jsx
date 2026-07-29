import { motion } from "framer-motion";
import {
  Cpu,
  Zap,
  Gauge,
  Thermometer,
  Droplets,
  Activity,
  Clock3,
  Wifi,
  WifiOff,
} from "lucide-react";

export default function MachineOverview({ machine }) {
  if (!machine) return null;

  const metrics = [
    {
      title: "Efficiency",
      value: `${machine.efficiency ?? 0}%`,
      progress: machine.efficiency ?? 0,
      icon: Cpu,
      gradient: "from-emerald-500 to-green-400",
    },
    {
      title: "Energy Usage",
      value: `${machine.energy ?? 0} kWh`,
      progress: Math.min(((machine.energy ?? 0) / 30) * 100, 100),
      icon: Zap,
      gradient: "from-yellow-500 to-amber-400",
    },
    {
      title: "RPM",
      value: (machine.rpm ?? 0).toLocaleString(),
      progress: Math.min(((machine.rpm ?? 0) / 4000) * 100, 100),
      icon: Gauge,
      gradient: "from-cyan-500 to-sky-400",
    },
    {
      title: "Temperature",
      value: `${machine.temperature ?? 0}°C`,
      progress: Math.min(machine.temperature ?? 0, 100),
      icon: Thermometer,
      gradient: "from-red-500 to-orange-400",
    },
    {
      title: "Oil Level",
      value: `${machine.oilLevel ?? 0}%`,
      progress: machine.oilLevel ?? 0,
      icon: Droplets,
      gradient: "from-blue-500 to-cyan-400",
    },
    {
      title: "Vibration",
      value: `${machine.vibration ?? 0} mm/s`,
      progress: Math.min(((machine.vibration ?? 0) / 10) * 100, 100),
      icon: Activity,
      gradient: "from-violet-500 to-indigo-400",
    },
    {
      title: "Runtime",
      value: machine.runtime ?? "0 hrs",
      progress: 75,
      icon: Clock3,
      gradient: "from-orange-500 to-yellow-400",
    },
    {
      title: "Connectivity",
      value: machine.connected ? "Online" : "Offline",
      progress: machine.connected ? 100 : 0,
      icon: machine.connected ? Wifi : WifiOff,
      gradient: machine.connected
        ? "from-emerald-500 to-lime-400"
        : "from-red-500 to-rose-400",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;

        return (
          <motion.div
            key={metric.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5 }}
            className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">
                  {metric.title}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white">
                  {metric.value}
                </h3>
              </div>

              <div
                className={`rounded-2xl bg-gradient-to-br ${metric.gradient} p-4`}
              >
                <Icon className="text-white" size={24} />
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex justify-between text-xs text-slate-400">
                <span>Status</span>
                <span>{Math.round(metric.progress)}%</span>
              </div>

              <div className="h-2 rounded-full bg-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${metric.progress}%`,
                  }}
                  transition={{ duration: 1 }}
                  className={`h-full rounded-full bg-gradient-to-r ${metric.gradient}`}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}