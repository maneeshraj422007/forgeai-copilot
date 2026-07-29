import {
  Activity,
  Factory,
  ShieldAlert,
  Wrench,
  Wifi,
  WifiOff,
} from "lucide-react";

const statusColors = {
  Running: "bg-emerald-500/10 text-emerald-400",
  Warning: "bg-amber-500/10 text-amber-400",
  Maintenance: "bg-blue-500/10 text-blue-400",
  Offline: "bg-red-500/10 text-red-400",
};

const riskColors = {
  Low: "bg-emerald-500/10 text-emerald-400",
  Medium: "bg-amber-500/10 text-amber-400",
  High: "bg-red-500/10 text-red-400",
};

export default function MachineFilters({
  machines,
  selectedStatus,
  setSelectedStatus,
  statusOptions,
}) {
  const connected = machines.filter(
    (machine) => machine.connected
  ).length;

  const offline = machines.length - connected;

  const maintenanceDue = machines.filter(
    (machine) =>
      machine.maintenanceDue === "Today" ||
      machine.maintenanceDue === "Overdue"
  ).length;

  return (
    <aside className="space-y-6">

      {/* Status */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <Activity
            size={18}
            className="text-cyan-400"
          />

          <h3 className="font-semibold text-white">
            Machine Status
          </h3>
        </div>

        <div className="space-y-2">

          {statusOptions.map((status) => {
            const count =
              status === "All"
                ? machines.length
                : machines.filter(
                    (machine) =>
                      machine.status === status
                  ).length;

            return (
              <button
                key={status}
                onClick={() =>
                  setSelectedStatus(status)
                }
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 transition ${
                  selectedStatus === status
                    ? "bg-cyan-600 text-white"
                    : "hover:bg-slate-800 text-slate-300"
                }`}
              >
                <span>{status}</span>

                <span
                  className={`rounded-full px-2 py-1 text-xs ${
                    status !== "All"
                      ? statusColors[status]
                      : "bg-slate-800"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}

        </div>

      </div>

      {/* Production Overview */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <Factory
            size={18}
            className="text-blue-400"
          />

          <h3 className="font-semibold text-white">
            Production Lines
          </h3>
        </div>

        <div className="space-y-3">

          {[...new Set(machines.map((m) => m.line))].map(
            (line) => (
              <div
                key={line}
                className="flex items-center justify-between rounded-xl bg-slate-950 p-3"
              >
                <span className="text-sm text-slate-300">
                  {line}
                </span>

                <span className="rounded-full bg-slate-800 px-2 py-1 text-xs text-white">
                  {
                    machines.filter(
                      (m) => m.line === line
                    ).length
                  }
                </span>
              </div>
            )
          )}

        </div>

      </div>

      {/* AI Risk */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <ShieldAlert
            size={18}
            className="text-violet-400"
          />

          <h3 className="font-semibold text-white">
            AI Risk Summary
          </h3>
        </div>

        <div className="space-y-3">

          {["Low", "Medium", "High"].map((risk) => (
            <div
              key={risk}
              className="flex items-center justify-between rounded-xl bg-slate-950 p-3"
            >
              <span className={riskColors[risk]}>
                {risk}
              </span>

              <span className="text-white">
                {
                  machines.filter(
                    (machine) =>
                      machine.aiRisk === risk
                  ).length
                }
              </span>
            </div>
          ))}

        </div>

      </div>

      {/* Maintenance */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <Wrench
            size={18}
            className="text-amber-400"
          />

          <h3 className="font-semibold text-white">
            Maintenance
          </h3>
        </div>

        <div className="rounded-2xl bg-slate-950 p-4">

          <p className="text-3xl font-bold text-white">
            {maintenanceDue}
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Machines require immediate attention
          </p>

        </div>

      </div>

      {/* Connectivity */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5">
          <h3 className="font-semibold text-white">
            Connectivity
          </h3>
        </div>

        <div className="space-y-3">

          <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">

            <div className="flex items-center gap-2">
              <Wifi
                size={17}
                className="text-emerald-400"
              />

              <span className="text-slate-300">
                Connected
              </span>
            </div>

            <span className="font-semibold text-white">
              {connected}
            </span>

          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">

            <div className="flex items-center gap-2">
              <WifiOff
                size={17}
                className="text-red-400"
              />

              <span className="text-slate-300">
                Offline
              </span>
            </div>

            <span className="font-semibold text-white">
              {offline}
            </span>

          </div>

        </div>

      </div>

    </aside>
  );
}