import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plug,
  Database,
  Bot,
  Wifi,
  Globe,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Settings,
} from "lucide-react";

export default function APIIntegration({ integrations }) {
  const [services] = useState(integrations);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
    >
      {/* Header */}

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-semibold text-white">
            API Integrations
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Manage external services connected to ForgeAI.
          </p>
        </div>

        <div className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400">
          {services.length} Connected
        </div>

      </div>

      {/* Integration Cards */}

      <div className="space-y-5">

        {services.map((service) => (
          <IntegrationCard
            key={service.name}
            service={service}
          />
        ))}

      </div>

      {/* Footer Stats */}

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <SummaryCard
          title="Connected"
          value={
            services.filter(
              (s) => s.status === "Connected"
            ).length
          }
        />

        <SummaryCard
          title="Disconnected"
          value={
            services.filter(
              (s) => s.status !== "Connected"
            ).length
          }
        />

        <SummaryCard
          title="Services"
          value={services.length}
        />

      </div>

    </motion.div>
  );
}

/* ------------------------------------------------ */

function IntegrationCard({ service }) {

  const icons = {
    "Gemini AI": Bot,
    MongoDB: Database,
    "SAP ERP": Globe,
    "MQTT Broker": Wifi,
    "REST API": Plug,
  };

  const Icon = icons[service.name] || Plug;

  const connected = service.status === "Connected";

  return (
    <div className="rounded-2xl bg-slate-950 p-5">

      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

        {/* Left */}

        <div className="flex items-center gap-4">

          <div className="rounded-xl bg-cyan-500/10 p-3">
            <Icon
              size={24}
              className="text-cyan-400"
            />
          </div>

          <div>

            <h3 className="font-semibold text-white">
              {service.name}
            </h3>

            <p className="text-sm text-slate-400">
              External Integration
            </p>

          </div>

        </div>

        {/* Status */}

        <div className="flex items-center gap-4">

          <span
            className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm ${
              connected
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {connected ? (
              <CheckCircle2 size={16} />
            ) : (
              <XCircle size={16} />
            )}

            {service.status}
          </span>

          <button className="rounded-xl bg-cyan-600 p-2 text-white transition hover:bg-cyan-500">
            <RefreshCw size={18} />
          </button>

          <button className="rounded-xl bg-slate-800 p-2 text-white transition hover:bg-slate-700">
            <Settings size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}

/* ------------------------------------------------ */

function SummaryCard({
  title,
  value,
}) {
  return (
    <div className="rounded-2xl bg-slate-950 p-5 text-center">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h3 className="mt-2 text-2xl font-bold text-cyan-400">
        {value}
      </h3>

    </div>
  );
}