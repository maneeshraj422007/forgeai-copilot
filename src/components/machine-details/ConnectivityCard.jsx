import {
  Wifi,
  WifiOff,
  Cloud,
  ShieldCheck,
  HardDrive,
  Clock3,
  Signal,
  Router,
} from "lucide-react";

export default function ConnectivityCard({ machine }) {
  if (!machine) return null;

  const connected = machine.connected ?? false;

  const items = [
    {
      icon: Router,
      label: "IP Address",
      value: machine.ipAddress ?? "192.168.1.101",
    },
    {
      icon: Signal,
      label: "Signal Strength",
      value: machine.signalStrength ?? "98%",
    },
    {
      icon: Clock3,
      label: "Last Heartbeat",
      value: machine.lastHeartbeat ?? "5 sec ago",
    },
    {
      icon: HardDrive,
      label: "Edge Device",
      value: machine.edgeStatus ?? "Online",
    },
    {
      icon: Cloud,
      label: "Cloud Sync",
      value: connected ? "Synchronized" : "Disconnected",
    },
    {
      icon: ShieldCheck,
      label: "Secure Channel",
      value: machine.security ?? "TLS 1.3",
    },
  ];

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="mb-8 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Connectivity
          </h2>

          <p className="mt-1 text-slate-400">
            Machine communication status
          </p>
        </div>

        <div
          className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
            connected
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-red-500/10 text-red-400"
          }`}
        >
          {connected ? (
            <Wifi size={18} />
          ) : (
            <WifiOff size={18} />
          )}

          {connected ? "Connected" : "Offline"}
        </div>

      </div>

      {/* Grid */}
      <div className="grid gap-5 md:grid-cols-2">

        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-5 transition hover:border-cyan-500/30"
            >
              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-cyan-500/10 p-3">
                  <Icon
                    size={22}
                    className="text-cyan-400"
                  />
                </div>

                <div>
                  <p className="text-sm text-slate-400">
                    {item.label}
                  </p>

                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {item.value}
                  </h3>
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Footer */}
      <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">

        <h3 className="font-semibold text-emerald-400">
          Network Health
        </h3>

        <p className="mt-3 text-sm leading-7 text-slate-300">
          {connected
            ? "The machine is securely connected to the ForgeAI Industrial Cloud. Telemetry is synchronised in real time, heartbeat signals are healthy, and encrypted communication is active."
            : "This machine is currently offline. Live telemetry is unavailable until the connection is restored. Check the gateway, network infrastructure, and edge device for faults."}
        </p>

      </div>

    </div>
  );
}