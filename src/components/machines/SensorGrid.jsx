import { motion } from "framer-motion";
import {
  Thermometer,
  Gauge,
  Activity,
  Zap,
  Droplets,
  Cpu,
} from "lucide-react";

export default function SensorGrid({ machine }) {
  const sensors = [
    {
      title: "Temperature",
      value: `${machine.temperature}°C`,
      percentage: Math.min(machine.temperature, 100),
      icon: Thermometer,
      color: "from-red-500 to-orange-500",
    },
    {
      title: "Pressure",
      value: `${machine.pressure} bar`,
      percentage: (machine.pressure / 10) * 100,
      icon: Gauge,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "RPM",
      value: machine.rpm.toLocaleString(),
      percentage: (machine.rpm / 4000) * 100,
      icon: Activity,
      color: "from-violet-500 to-indigo-500",
    },
    {
      title: "Energy",
      value: `${machine.energy} kWh`,
      percentage: (machine.energy / 30) * 100,
      icon: Zap,
      color: "from-yellow-500 to-amber-500",
    },
    {
      title: "Oil Level",
      value: `${machine.oilLevel}%`,
      percentage: machine.oilLevel,
      icon: Droplets,
      color: "from-cyan-500 to-sky-500",
    },
    {
      title: "Efficiency",
      value: `${machine.efficiency}%`,
      percentage: machine.efficiency,
      icon: Cpu,
      color: "from-emerald-500 to-green-500",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">

        <div>

          <h2 className="text-xl font-semibold text-white">
            Live Sensor Dashboard
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Real-time operational metrics
          </p>

        </div>

        <div className="rounded-full bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400">
          ● Live
        </div>

      </div>

      {/* Sensor Cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

        {sensors.map((sensor) => {
          const Icon = sensor.icon;

          return (
            <motion.div
              key={sensor.title}
              whileHover={{
                y: -4,
                scale: 1.02,
              }}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-5"
            >
              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-slate-400">
                    {sensor.title}
                  </p>

                  <h3 className="mt-2 text-3xl font-bold text-white">
                    {sensor.value}
                  </h3>

                </div>

                <div
                  className={`rounded-2xl bg-gradient-to-br ${sensor.color} p-4`}
                >
                  <Icon
                    size={24}
                    className="text-white"
                  />
                </div>

              </div>

              {/* Progress */}
              <div className="mt-6">

                <div className="mb-2 flex justify-between text-xs text-slate-400">

                  <span>Current</span>

                  <span>
                    {Math.round(sensor.percentage)}%
                  </span>

                </div>

                <div className="h-2 rounded-full bg-slate-800">

                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${sensor.percentage}%`,
                    }}
                    transition={{
                      duration: 1,
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${sensor.color}`}
                  />

                </div>

              </div>

            </motion.div>
          );
        })}

      </div>

      {/* Footer Summary */}
      <div className="mt-8 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="font-semibold text-cyan-400">
              AI Sensor Analysis
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-300">
              All sensors are streaming successfully. Temperature,
              pressure, and vibration remain within operational
              thresholds. Efficiency is stable, and no abnormal
              behaviour has been detected.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}