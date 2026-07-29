import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const telemetryData = [
  { time: "08:00", temperature: 42, vibration: 2.1, energy: 16.2, rpm: 2900 },
  { time: "09:00", temperature: 44, vibration: 2.3, energy: 17.1, rpm: 2950 },
  { time: "10:00", temperature: 46, vibration: 2.4, energy: 17.8, rpm: 3000 },
  { time: "11:00", temperature: 47, vibration: 2.5, energy: 18.2, rpm: 3080 },
  { time: "12:00", temperature: 48, vibration: 2.6, energy: 18.8, rpm: 3150 },
  { time: "13:00", temperature: 49, vibration: 2.8, energy: 19.1, rpm: 3200 },
  { time: "14:00", temperature: 47, vibration: 2.5, energy: 18.5, rpm: 3120 },
];

const chartConfig = [
  {
    title: "Temperature Trend",
    dataKey: "temperature",
    stroke: "#ef4444",
    unit: "°C",
  },
  {
    title: "Energy Consumption",
    dataKey: "energy",
    stroke: "#f59e0b",
    unit: "kWh",
  },
  {
    title: "RPM History",
    dataKey: "rpm",
    stroke: "#06b6d4",
    unit: "RPM",
  },
  {
    title: "Vibration Analysis",
    dataKey: "vibration",
    stroke: "#8b5cf6",
    unit: "mm/s",
  },
];

export default function SensorCharts() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">
          Telemetry Analytics
        </h2>

        <p className="mt-1 text-slate-400">
          Historical operational metrics for predictive monitoring
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {chartConfig.map((chart) => (
          <div
            key={chart.dataKey}
            className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
          >
            <h3 className="mb-5 text-lg font-semibold text-white">
              {chart.title}
            </h3>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={telemetryData}>
                  <CartesianGrid
                    stroke="#1e293b"
                    strokeDasharray="3 3"
                  />

                  <XAxis
                    dataKey="time"
                    stroke="#94a3b8"
                  />

                  <YAxis
                    stroke="#94a3b8"
                    unit={chart.unit}
                  />

                  <Tooltip
                    contentStyle={{
                      background: "#0f172a",
                      border: "1px solid #334155",
                      borderRadius: "12px",
                      color: "#fff",
                    }}
                  />

                  <Legend />

                  <Line
                    type="monotone"
                    dataKey={chart.dataKey}
                    stroke={chart.stroke}
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-6">
        <h3 className="font-semibold text-cyan-400">
          AI Trend Analysis
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-300">
          Machine telemetry is stable across the monitoring window.
          Temperature remains below the critical threshold of 60°C,
          vibration is within acceptable limits, and energy consumption
          follows the expected production profile. No anomalies have been
          detected by the predictive analytics engine.
        </p>
      </div>
    </div>
  );
}