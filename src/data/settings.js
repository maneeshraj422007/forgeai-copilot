export const profile = {
  name: "Alex Johnson",
  email: "alex.johnson@forgeai.com",
  role: "Plant Manager",
  department: "Manufacturing",
  factory: "ForgeAI Smart Factory",
  avatar:
    "https://ui-avatars.com/api/?name=Alex+Johnson&background=0f172a&color=ffffff",
};

export const factorySettings = {
  factoryName: "ForgeAI Smart Factory",
  location: "Hyderabad",
  timezone: "Asia/Kolkata",
  shifts: 3,
  productionLines: 12,
  units: "Metric",
};

export const aiSettings = {
  geminiEnabled: true,
  predictiveMaintenance: true,
  smartSuggestions: true,
  autoInsights: true,
  confidenceThreshold: 92,
  language: "English",
};

export const notificationSettings = {
  email: true,
  sms: false,
  browser: true,
  machineAlerts: true,
  criticalAlerts: true,
  weeklyReports: true,
};

export const securitySettings = {
  twoFactor: true,
  activeSessions: 4,
  apiTokens: 2,
  lastLogin: "Today • 09:15 AM",
};

export const appearanceSettings = {
  theme: "Dark",
  accentColor: "Cyan",
  animations: true,
  compactMode: false,
};

export const backupSettings = {
  autoBackup: true,
  storageUsed: 18.4,
  totalStorage: 50,
  lastBackup: "Today • 02:00 AM",
};

export const apiIntegrations = [
  {
    name: "Gemini AI",
    status: "Connected",
  },
  {
    name: "MongoDB",
    status: "Connected",
  },
  {
    name: "SAP ERP",
    status: "Disconnected",
  },
  {
    name: "MQTT Broker",
    status: "Connected",
  },
  {
    name: "REST API",
    status: "Connected",
  },
];

export const systemInfo = {
  version: "2.1.0",
  build: "2026.07.29",
  environment: "Production",
  cpuUsage: 38,
  memoryUsage: 62,
  database: "Healthy",
  aiEngine: "Online",
};