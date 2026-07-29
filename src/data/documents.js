export const documents = [
  {
    id: 1,
    name: "Machine_Manual_CNC_X500.pdf",
    type: "PDF",
    category: "Machine Manual",
    size: "2.4 MB",
    uploadedBy: "Admin",
    uploadedAt: "2026-07-28",
    lastViewed: "2 hours ago",
    aiIndexed: true,
    aiSummary: true,
    confidence: 98,
    status: "Ready",
    version: "v3.2",
    pages: 146,
    tags: [
      "Maintenance",
      "Safety",
      "Hydraulics",
      "Calibration",
    ],
  },

  {
    id: 2,
    name: "Preventive_Maintenance_Log.xlsx",
    type: "Excel",
    category: "Maintenance",
    size: "1.2 MB",
    uploadedBy: "Maintenance Team",
    uploadedAt: "2026-07-27",
    lastViewed: "Yesterday",
    aiIndexed: true,
    aiSummary: false,
    confidence: 95,
    status: "Ready",
    version: "v5.1",
    sheets: 12,
    tags: [
      "Maintenance",
      "Inspection",
      "Downtime",
    ],
  },

  {
    id: 3,
    name: "Factory_SOP.docx",
    type: "DOCX",
    category: "SOP",
    size: "860 KB",
    uploadedBy: "Operations",
    uploadedAt: "2026-07-24",
    lastViewed: "Today",
    aiIndexed: true,
    aiSummary: true,
    confidence: 99,
    status: "Ready",
    version: "v4.0",
    pages: 82,
    tags: [
      "SOP",
      "Operations",
      "Safety",
    ],
  },

  {
    id: 4,
    name: "Incident_Report_Q2.pdf",
    type: "PDF",
    category: "Reports",
    size: "4.7 MB",
    uploadedBy: "Safety Officer",
    uploadedAt: "2026-07-18",
    lastViewed: "3 days ago",
    aiIndexed: true,
    aiSummary: true,
    confidence: 97,
    status: "Ready",
    version: "v2.1",
    pages: 74,
    tags: [
      "Incidents",
      "Safety",
      "Risk",
    ],
  },

  {
    id: 5,
    name: "Robot_Arm_Diagnostics.pdf",
    type: "PDF",
    category: "Diagnostics",
    size: "3.6 MB",
    uploadedBy: "AI System",
    uploadedAt: "2026-07-25",
    lastViewed: "5 hours ago",
    aiIndexed: true,
    aiSummary: true,
    confidence: 96,
    status: "Processing",
    version: "v1.8",
    pages: 96,
    tags: [
      "Robot",
      "Diagnostics",
      "Sensors",
    ],
  },

  {
    id: 6,
    name: "Energy_Consumption_Report.xlsx",
    type: "Excel",
    category: "Analytics",
    size: "980 KB",
    uploadedBy: "Energy Team",
    uploadedAt: "2026-07-20",
    lastViewed: "Today",
    aiIndexed: true,
    aiSummary: false,
    confidence: 94,
    status: "Ready",
    version: "v6.0",
    sheets: 18,
    tags: [
      "Energy",
      "Utilities",
      "Efficiency",
    ],
  },

  {
    id: 7,
    name: "Quality_Inspection_Checklist.docx",
    type: "DOCX",
    category: "Quality",
    size: "540 KB",
    uploadedBy: "Quality Team",
    uploadedAt: "2026-07-21",
    lastViewed: "Yesterday",
    aiIndexed: false,
    aiSummary: false,
    confidence: 0,
    status: "Indexing",
    version: "v2.3",
    pages: 24,
    tags: [
      "Quality",
      "Inspection",
      "ISO",
    ],
  },

  {
    id: 8,
    name: "Warehouse_Inventory.xlsx",
    type: "Excel",
    category: "Inventory",
    size: "1.8 MB",
    uploadedBy: "Warehouse",
    uploadedAt: "2026-07-22",
    lastViewed: "Today",
    aiIndexed: true,
    aiSummary: false,
    confidence: 93,
    status: "Ready",
    version: "v7.4",
    sheets: 15,
    tags: [
      "Inventory",
      "Warehouse",
      "Stock",
    ],
  },
];

export const documentCategories = [
  "All",
  "Machine Manual",
  "Maintenance",
  "SOP",
  "Reports",
  "Diagnostics",
  "Analytics",
  "Quality",
  "Inventory",
];

export const documentTypes = [
  "All",
  "PDF",
  "DOCX",
  "Excel",
];

export const documentStats = {
  totalDocuments: 147,
  aiIndexed: 138,
  processing: 6,
  failed: 3,

  storageUsed: "18.6 GB",
  storageTotal: "25 GB",

  aiKnowledgeScore: 96,

  lastUpdated: "5 mins ago",

  averageConfidence: 97,
};

export const recentActivities = [
  {
    id: 1,
    action: "Machine Manual Uploaded",
    user: "Admin",
    time: "5 mins ago",
  },

  {
    id: 2,
    action: "Maintenance Report Indexed",
    user: "ForgeAI",
    time: "20 mins ago",
  },

  {
    id: 3,
    action: "Factory SOP Updated",
    user: "Operations",
    time: "1 hour ago",
  },

  {
    id: 4,
    action: "Incident Report Analysed",
    user: "ForgeAI",
    time: "Yesterday",
  },
];