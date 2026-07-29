import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { motion } from "framer-motion";

const data = [
  { day: "Mon", maintenance: 12 },
  { day: "Tue", maintenance: 9 },
  { day: "Wed", maintenance: 15 },
  { day: "Thu", maintenance: 8 },
  { day: "Fri", maintenance: 18 },
  { day: "Sat", maintenance: 11 },
  { day: "Sun", maintenance: 6 },
];

export default function MaintenanceTrendChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Maintenance Trend
          </h2>

          <p className="text-sm text-slate-400">
            Weekly maintenance activities
          </p>
        </div>

        <div className="rounded-xl bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-400">
          Last 7 Days
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="maintenanceGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#3B82F6"
                  stopOpacity={0.45}
                />

                <stop
                  offset="100%"
                  stopColor="#3B82F6"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              stroke="#334155"
            />

            <XAxis
              dataKey="day"
              stroke="#94A3B8"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#94A3B8"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "#0F172A",
                border: "1px solid #334155",
                borderRadius: "12px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="maintenance"
              stroke="#3B82F6"
              strokeWidth={3}
              fill="url(#maintenanceGradient)"
            />

            <Line
              type="monotone"
              dataKey="maintenance"
              stroke="#60A5FA"
              strokeWidth={3}
              dot={{
                r: 5,
                fill: "#3B82F6",
              }}
              activeDot={{
                r: 7,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-sm text-slate-400">
            Total
          </p>

          <h3 className="mt-2 text-2xl font-bold text-white">
            79
          </h3>
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-sm text-slate-400">
            Completed
          </p>

          <h3 className="mt-2 text-2xl font-bold text-green-400">
            63
          </h3>
        </div>

        <div className="rounded-xl bg-slate-800 p-4">
          <p className="text-sm text-slate-400">
            Pending
          </p>

          <h3 className="mt-2 text-2xl font-bold text-orange-400">
            16
          </h3>
        </div>
      </div>
    </motion.div>
  );
}