import { Factory, Wrench, Activity, Bot } from "lucide-react";
import { motion } from "framer-motion";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import MachineHealthChart from "../components/charts/MachineHealthChart";
import MaintenanceTrendChart from "../components/charts/MaintenanceTrendChart";
import InsightCard from "../components/dashboard/InsightCard";
import ActivityTimeline from "../components/dashboard/ActivityTimeline";
import QuickActions from "../components/dashboard/QuickActions";

export default function Dashboard() {
  const stats = [
    {
      title: "Machines Online",
      value: "128",
      change: "+12%",
      icon: Factory,
      color: "blue",
    },
    {
      title: "Pending Maintenance",
      value: "18",
      change: "-4%",
      icon: Wrench,
      color: "orange",
    },
    {
      title: "Factory Efficiency",
      value: "97.4%",
      change: "+2.1%",
      icon: Activity,
      color: "green",
    },
    {
      title: "AI Alerts",
      value: "05",
      change: "+1",
      icon: Bot,
      color: "red",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Hero */}
      <DashboardHeader />

      {/* KPI Cards */}
      <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            change={item.change}
            icon={item.icon}
            color={item.color}
          />
        ))}
      </section>

      {/* Analytics */}
      <section className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <MaintenanceTrendChart />
        </div>

        <div>
          <InsightCard />
        </div>
      </section>

      {/* Health + Activity */}
      <section className="grid gap-6 xl:grid-cols-2">
        <MachineHealthChart />

        <ActivityTimeline />
      </section>

      {/* Quick Actions */}
      <QuickActions />
    </motion.div>
  );
}