import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

const data = [
  { name: "Healthy", value: 82, color: "#22C55E" },
  { name: "Warning", value: 13, color: "#F59E0B" },
  { name: "Critical", value: 5, color: "#EF4444" },
];

export default function MachineHealthChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Machine Health
          </h2>

          <p className="text-sm text-slate-400">
            Live operational status
          </p>
        </div>

        <div className="rounded-xl bg-green-500/10 px-3 py-1 text-sm font-medium text-green-400">
          82% Healthy
        </div>
      </div>

      {/* Chart */}
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip
              contentStyle={{
                background: "#0F172A",
                border: "1px solid #334155",
                borderRadius: "12px",
                color: "#fff",
              }}
            />

            <Pie
              data={data}
              dataKey="value"
              innerRadius={75}
              outerRadius={105}
              paddingAngle={4}
            >
              {data.map((entry) => (
                <Cell
                  key={entry.name}
                  fill={entry.color}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="mt-5 grid grid-cols-3 gap-4">
        {data.map((item) => (
          <div
            key={item.name}
            className="rounded-2xl bg-slate-800 p-4"
          >
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-sm text-slate-400">
                {item.name}
              </span>
            </div>

            <h3 className="mt-2 text-2xl font-bold text-white">
              {item.value}%
            </h3>
          </div>
        ))}
      </div>
    </motion.div>
  );
}