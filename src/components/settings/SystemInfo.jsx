import { motion } from "framer-motion";
import {
  Cpu,
  MemoryStick,
  Database,
  Bot,
  Server,
  Package,
  Activity,
  CheckCircle2,
} from "lucide-react";

export default function SystemInfo({ system }) {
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
            System Information
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Current ForgeAI platform status and resource utilization.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-400">
          <CheckCircle2 size={16} />
          Healthy
        </div>

      </div>

      {/* Info Cards */}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

        <InfoCard
          icon={Package}
          title="Version"
          value={system.version}
        />

        <InfoCard
          icon={Server}
          title="Build"
          value={system.build}
        />

        <InfoCard
          icon={Activity}
          title="Environment"
          value={system.environment}
        />

      </div>

      {/* Performance */}

      <div className="mt-8 space-y-6">

        <ProgressCard
          icon={Cpu}
          title="CPU Usage"
          value={system.cpuUsage}
        />

        <ProgressCard
          icon={MemoryStick}
          title="Memory Usage"
          value={system.memoryUsage}
        />

      </div>

      {/* Services */}

      <div className="mt-8 grid gap-5 md:grid-cols-2">

        <StatusCard
          icon={Database}
          title="Database"
          value={system.database}
        />

        <StatusCard
          icon={Bot}
          title="AI Engine"
          value={system.aiEngine}
        />

      </div>

      {/* Footer */}

      <div className="mt-8 rounded-2xl bg-slate-950 p-5">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>

            <p className="text-sm text-slate-400">
              System Health
            </p>

            <h3 className="text-xl font-bold text-green-400">
              Excellent
            </h3>

          </div>

          <div className="rounded-full bg-green-500/10 px-5 py-2 text-green-400">
            All Services Running
          </div>

        </div>

      </div>

    </motion.div>
  );
}

/* ------------------------------------------------ */

function InfoCard({
  icon: Icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl bg-slate-950 p-5">

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
        <Icon
          size={24}
          className="text-cyan-400"
        />
      </div>

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h3 className="mt-2 text-lg font-semibold text-white">
        {value}
      </h3>

    </div>
  );
}

/* ------------------------------------------------ */

function ProgressCard({
  icon: Icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl bg-slate-950 p-5">

      <div className="mb-4 flex items-center gap-3">

        <div className="rounded-xl bg-cyan-500/10 p-3">
          <Icon
            size={20}
            className="text-cyan-400"
          />
        </div>

        <div>

          <h3 className="font-semibold text-white">
            {title}
          </h3>

          <p className="text-sm text-slate-400">
            {value}%
          </p>

        </div>

      </div>

      <div className="h-3 overflow-hidden rounded-full bg-slate-700">

        <motion.div
          initial={{ width: 0 }}
          animate={{
            width: `${value}%`,
          }}
          transition={{
            duration: 1,
          }}
          className="h-full rounded-full bg-cyan-500"
        />

      </div>

    </div>
  );
}

/* ------------------------------------------------ */

function StatusCard({
  icon: Icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl bg-slate-950 p-5">

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-cyan-500/10 p-3">
            <Icon
              size={20}
              className="text-cyan-400"
            />
          </div>

          <div>

            <h3 className="font-semibold text-white">
              {title}
            </h3>

            <p className="text-sm text-slate-400">
              Connected Service
            </p>

          </div>

        </div>

        <span className="rounded-full bg-green-500/10 px-3 py-1 text-green-400">
          {value}
        </span>

      </div>

    </div>
  );
}