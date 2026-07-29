import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  Mail,
  Smartphone,
  Monitor,
  AlertTriangle,
  FileText,
  Save,
} from "lucide-react";

export default function NotificationSettings({ settings }) {
  const [formData, setFormData] = useState(settings);

  const toggle = (field) => {
    setFormData((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSave = () => {
    console.log("Notification Settings:", formData);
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
            Notification Settings
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Manage how ForgeAI notifies you about important events.
          </p>
        </div>

        <div className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400">
          Alerts
        </div>

      </div>

      {/* Notification Options */}

      <div className="space-y-5">

        <NotificationCard
          icon={Mail}
          title="Email Notifications"
          description="Receive alerts and reports via email."
          enabled={formData.email}
          onToggle={() => toggle("email")}
        />

        <NotificationCard
          icon={Smartphone}
          title="SMS Notifications"
          description="Receive critical SMS alerts."
          enabled={formData.sms}
          onToggle={() => toggle("sms")}
        />

        <NotificationCard
          icon={Monitor}
          title="Browser Notifications"
          description="Show real-time notifications in your browser."
          enabled={formData.browser}
          onToggle={() => toggle("browser")}
        />

        <NotificationCard
          icon={Bell}
          title="Machine Alerts"
          description="Notify when machine status changes."
          enabled={formData.machineAlerts}
          onToggle={() => toggle("machineAlerts")}
        />

        <NotificationCard
          icon={AlertTriangle}
          title="Critical Alerts"
          description="Receive emergency production alerts."
          enabled={formData.criticalAlerts}
          onToggle={() => toggle("criticalAlerts")}
        />

        <NotificationCard
          icon={FileText}
          title="Weekly Reports"
          description="Automatically receive weekly AI reports."
          enabled={formData.weeklyReports}
          onToggle={() => toggle("weeklyReports")}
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

/* ---------------------------------------------------------------- */

function NotificationCard({
  icon: Icon,
  title,
  description,
  enabled,
  onToggle,
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-slate-950 p-5">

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

      {/* Toggle */}

      <button
        onClick={onToggle}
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

    </div>
  );
}