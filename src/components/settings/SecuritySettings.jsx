import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Smartphone,
  Clock3,
  LogOut,
  Save,
} from "lucide-react";

export default function SecuritySettings({ settings }) {
  const [security, setSecurity] = useState(settings);

  const toggle2FA = () => {
    setSecurity((prev) => ({
      ...prev,
      twoFactor: !prev.twoFactor,
    }));
  };

  const handleSave = () => {
    console.log("Security Settings:", security);
    // Backend Integration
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
            Security Settings
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Manage authentication, sessions and API access.
          </p>
        </div>

        <div className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
          Protected
        </div>

      </div>

      {/* Two Factor */}

      <SettingRow
        icon={Smartphone}
        title="Two-Factor Authentication"
        description="Increase account security using OTP verification."
      >
        <Toggle
          enabled={security.twoFactor}
          onClick={toggle2FA}
        />
      </SettingRow>

      {/* Password */}

      <SettingRow
        icon={Lock}
        title="Password"
        description="Change your account password."
      >
        <button className="rounded-xl bg-cyan-600 px-4 py-2 text-sm text-white transition hover:bg-cyan-500">
          Change Password
        </button>
      </SettingRow>

      {/* API Token */}

      <SettingRow
        icon={KeyRound}
        title="API Tokens"
        description="Manage integration tokens."
      >
        <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-400">
          {security.apiTokens} Active
        </span>
      </SettingRow>

      {/* Sessions */}

      <SettingRow
        icon={ShieldCheck}
        title="Active Sessions"
        description="Devices currently signed in."
      >
        <span className="rounded-full bg-violet-500/10 px-3 py-1 text-violet-400">
          {security.activeSessions}
        </span>
      </SettingRow>

      {/* Last Login */}

      <SettingRow
        icon={Clock3}
        title="Last Login"
        description={security.lastLogin}
      >
        <button className="rounded-xl bg-red-600 px-4 py-2 text-sm text-white transition hover:bg-red-500">
          <LogOut className="mr-2 inline" size={16} />
          Logout All
        </button>
      </SettingRow>

      {/* Summary */}

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <SummaryCard
          title="2FA"
          value={security.twoFactor ? "Enabled" : "Disabled"}
          color={
            security.twoFactor
              ? "text-green-400"
              : "text-red-400"
          }
        />

        <SummaryCard
          title="Sessions"
          value={security.activeSessions}
          color="text-cyan-400"
        />

        <SummaryCard
          title="API Tokens"
          value={security.apiTokens}
          color="text-violet-400"
        />

      </div>

      {/* Save */}

      <div className="mt-8 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 font-medium text-white transition hover:bg-cyan-500"
        >
          <Save size={18} />
          Save Changes
        </button>

      </div>
    </motion.div>
  );
}

/* -------------------------------------------------- */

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

/* -------------------------------------------------- */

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

/* -------------------------------------------------- */

function SummaryCard({
  title,
  value,
  color,
}) {
  return (
    <div className="rounded-2xl bg-slate-950 p-5 text-center">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h3 className={`mt-2 text-xl font-bold ${color}`}>
        {value}
      </h3>

    </div>
  );
}