import ProfileCard from "../components/settings/ProfileCard";
import FactorySettings from "../components/settings/FactorySettings";
import AISettings from "../components/settings/AISettings";
import NotificationSettings from "../components/settings/NotificationSettings";
import SecuritySettings from "../components/settings/SecuritySettings";
import ThemeSettings from "../components/settings/ThemeSettings";
import BackupSettings from "../components/settings/BackupSettings";
import APIIntegration from "../components/settings/APIIntegration";
import SystemInfo from "../components/settings/SystemInfo";

import {
  profile,
  factorySettings,
  aiSettings,
  notificationSettings,
  securitySettings,
  appearanceSettings,
  backupSettings,
  apiIntegrations,
  systemInfo,
} from "../data/settings";

import { Settings2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Settings() {
  return (
    <div className="min-h-screen bg-slate-950 p-6">

      {/* Header */}

      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex items-center gap-4"
      >
        <div className="rounded-2xl bg-cyan-500/10 p-4">
          <Settings2
            size={30}
            className="text-cyan-400"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold text-white">
            Settings
          </h1>

          <p className="mt-1 text-slate-400">
            Configure ForgeAI platform preferences and integrations.
          </p>
        </div>
      </motion.div>

      {/* Layout */}

      <div className="grid gap-6 lg:grid-cols-12">

        {/* Left Sidebar */}

        <div className="lg:col-span-4 xl:col-span-3">
          <div className="sticky top-6">
            <ProfileCard profile={profile} />
          </div>
        </div>

        {/* Main Content */}

        <div className="space-y-6 lg:col-span-8 xl:col-span-9">

          <FactorySettings
            settings={factorySettings}
          />

          <AISettings
            settings={aiSettings}
          />

          <NotificationSettings
            settings={notificationSettings}
          />

          <SecuritySettings
            settings={securitySettings}
          />

          <ThemeSettings
            settings={appearanceSettings}
          />

          <BackupSettings
            settings={backupSettings}
          />

          <APIIntegration
            integrations={apiIntegrations}
          />

          <SystemInfo
            system={systemInfo}
          />

        </div>

      </div>

    </div>
  );
}