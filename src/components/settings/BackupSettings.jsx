import { useState } from "react";
import { motion } from "framer-motion";
import {
  Database,
  HardDrive,
  RefreshCw,
  Download,
  Upload,
  Clock3,
  Save,
} from "lucide-react";

export default function BackupSettings({ settings }) {
  const [backup, setBackup] = useState(settings);

  const toggleBackup = () => {
    setBackup((prev) => ({
      ...prev,
      autoBackup: !prev.autoBackup,
    }));
  };

  const storagePercentage = Math.round(
    (backup.storageUsed / backup.totalStorage) * 100
  );

  const handleSave = () => {
    console.log("Backup Settings:", backup);
    // Backend integration later
  };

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
            Backup Settings
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Protect your factory data with automated backups.
          </p>
        </div>

        <div className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
          Secure
        </div>

      </div>

      {/* Auto Backup */}

      <SettingRow
        icon={Database}
        title="Automatic Backup"
        description="Automatically backup factory data every day."
      >
        <Toggle
          enabled={backup.autoBackup}
          onClick={toggleBackup}
        />
      </SettingRow>

      {/* Last Backup */}

      <SettingRow
        icon={Clock3}
        title="Last Backup"
        description={backup.lastBackup}
      >
        <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-400">
          Successful
        </span>
      </SettingRow>

      {/* Storage */}

      <div className="mt-8 rounded-2xl bg-slate-950 p-5">

        <div className="mb-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <HardDrive
              size={20}
              className="text-cyan-400"
            />

            <h3 className="font-semibold text-white">
              Storage Usage
            </h3>
          </div>

          <span className="text-sm text-slate-400">
            {backup.storageUsed} GB / {backup.totalStorage} GB
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-slate-700">

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${storagePercentage}%`,
            }}
            transition={{ duration: 0.8 }}
            className="h-full rounded-full bg-cyan-500"
          />

        </div>

        <p className="mt-3 text-sm text-slate-400">
          {storagePercentage}% Storage Used
        </p>

      </div>

      {/* Actions */}

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <ActionCard
          icon={RefreshCw}
          title="Backup Now"
          description="Create an instant backup."
        />

        <ActionCard
          icon={Download}
          title="Download Backup"
          description="Export current backup."
        />

        <ActionCard
          icon={Upload}
          title="Restore Backup"
          description="Restore previous data."
        />

      </div>

      {/* Summary */}

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <SummaryCard
          title="Auto Backup"
          value={
            backup.autoBackup
              ? "Enabled"
              : "Disabled"
          }
        />

        <SummaryCard
          title="Storage Used"
          value={`${storagePercentage}%`}
        />

        <SummaryCard
          title="Last Backup"
          value="Today"
        />

      </div>

      {/* Save */}

      <div className="mt-8 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-white transition hover:bg-cyan-500"
        >
          <Save size={18} />
          Save Changes
        </button>

      </div>

    </motion.div>
  );
}

/* ------------------------------------------------ */

function SettingRow({
  icon: Icon,
  title,
  description,
  children,
}) {
  return (
    <div className="mb-5 flex items-center justify-between rounded-2xl bg-slate-950 p-5">

      <div className="flex items-center gap-4">

        <div className="rounded-xl bg-cyan-500/10 p-3">
          <Icon
            size={20}
            className="text-cyan-400"
          />
        </div>

        <div>

          <h3 className="font-medium text-white">
            {title}
          </h3>

          <p className="text-sm text-slate-400">
            {description}
          </p>

        </div>

      </div>

      {children}

    </div>
  );
}

/* ------------------------------------------------ */

function Toggle({
  enabled,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`relative h-7 w-14 rounded-full transition ${
        enabled
          ? "bg-cyan-500"
          : "bg-slate-700"
      }`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${
          enabled
            ? "left-8"
            : "left-1"
        }`}
      />
    </button>
  );
}

/* ------------------------------------------------ */

function ActionCard({
  icon: Icon,
  title,
  description,
}) {
  return (
    <button className="rounded-2xl bg-slate-950 p-6 text-left transition hover:bg-slate-800">

      <Icon
        size={28}
        className="mb-4 text-cyan-400"
      />

      <h3 className="font-semibold text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-400">
        {description}
      </p>

    </button>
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

      <h3 className="mt-2 text-xl font-bold text-cyan-400">
        {value}
      </h3>

    </div>
  );
}