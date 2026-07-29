export const reports = [
  {
    id: 1,
    title: "Daily Production Report",
    category: "Production",
    machine: "All Machines",
    generatedOn: "2026-07-29 09:00 AM",
    generatedBy: "ForgeAI",
    status: "Completed",
    format: "PDF",
    aiGenerated: true,
    confidence: 98,
    downloads: 42,
    size: "2.4 MB",
    priority: "High",
    summary:
      "Production targets were achieved with 97% operational efficiency. No major bottlenecks detected.",
  },

  {
    id: 2,
    title: "Predictive Maintenance Report",
    category: "Maintenance",
    machine: "Hydraulic Press H200",
    generatedOn: "2026-07-29 10:15 AM",
    generatedBy: "ForgeAI",
    status: "Scheduled",
    format: "PDF",
    aiGenerated: true,
    confidence: 96,
    downloads: 12,
    size: "1.8 MB",
    priority: "Critical",
    summary:
      "AI predicts bearing wear within the next 5 operational days.",
  },

  {
    id: 3,
    title: "Machine Health Summary",
    category: "Health",
    machine: "All Machines",
    generatedOn: "2026-07-28 06:30 PM",
    generatedBy: "ForgeAI",
    status: "Completed",
    format: "PDF",
    aiGenerated: true,
    confidence: 99,
    downloads: 31,
    size: "3.1 MB",
    priority: "Medium",
    summary:
      "Fleet health score remains excellent with only one machine requiring immediate attention.",
  },

  {
    id: 4,
    title: "Energy Consumption Report",
    category: "Energy",
    machine: "Plant 1",
    generatedOn: "2026-07-28 04:00 PM",
    generatedBy: "ForgeAI",
    status: "Completed",
    format: "Excel",
    aiGenerated: false,
    confidence: 94,
    downloads: 18,
    size: "1.2 MB",
    priority: "Low",
    summary:
      "Energy consumption decreased by 6.8% compared to last week.",
  },

  {
    id: 5,
    title: "Safety Incident Report",
    category: "Safety",
    machine: "Assembly Line",
    generatedOn: "2026-07-27 03:40 PM",
    generatedBy: "Operations Team",
    status: "Pending Review",
    format: "PDF",
    aiGenerated: false,
    confidence: 91,
    downloads: 5,
    size: "850 KB",
    priority: "Critical",
    summary:
      "Minor safety incident reported with no injuries. Corrective actions are in progress.",
  },

  {
    id: 6,
    title: "Monthly Executive Summary",
    category: "Executive",
    machine: "Entire Factory",
    generatedOn: "2026-07-25 08:00 AM",
    generatedBy: "ForgeAI",
    status: "Completed",
    format: "PDF",
    aiGenerated: true,
    confidence: 99,
    downloads: 67,
    size: "5.8 MB",
    priority: "High",
    summary:
      "Overall production increased by 12% while maintenance costs decreased by 9%.",
  },
];

export const reportCategories = [
  "All",
  "Production",
  "Maintenance",
  "Health",
  "Energy",
  "Safety",
  "Executive",
];

export const reportStatuses = [
  "All",
  "Completed",
  "Scheduled",
  "Pending Review",
];

export const reportFormats = [
  "All",
  "PDF",
  "Excel",
];

export const reportStats = {
  totalReports: 126,
  aiGenerated: 98,
  downloads: 842,
  scheduled: 14,
  pendingReview: 5,
  averageConfidence: 97,
};

export const recentReportActivity = [
  {
    id: 1,
    action: "Generated Daily Production Report",
    user: "ForgeAI",
    time: "10 min ago",
  },
  {
    id: 2,
    action: "Downloaded Machine Health Summary",
    user: "Plant Manager",
    time: "32 min ago",
  },
  {
    id: 3,
    action: "Scheduled Predictive Maintenance Report",
    user: "Maintenance Team",
    time: "1 hour ago",
  },
  {
    id: 4,
    action: "Reviewed Energy Consumption Report",
    user: "Energy Analyst",
    time: "Yesterday",
  },
];

export const aiInsights = [
  {
    id: 1,
    title: "Maintenance Risk",
    value: "Low",
    color: "emerald",
    description:
      "Only one critical machine requires immediate maintenance.",
  },
  {
    id: 2,
    title: "Production Trend",
    value: "+12%",
    color: "cyan",
    description:
      "Production output continues to improve week over week.",
  },
  {
    id: 3,
    title: "Energy Optimization",
    value: "6.8%",
    color: "amber",
    description:
      "Potential energy savings identified through AI analysis.",
  },
];