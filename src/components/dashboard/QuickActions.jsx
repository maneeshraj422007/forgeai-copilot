import { motion } from "framer-motion";
import {
  Upload,
  Bot,
  FileText,
  Factory,
  BarChart3,
  ArrowRight,
} from "lucide-react";

const actions = [
  {
    title: "Upload Manual",
    description: "Upload machine manuals & SOPs",
    icon: Upload,
    color: "bg-blue-500/10 text-blue-400",
  },
  {
    title: "Run AI Analysis",
    description: "Analyze factory documents",
    icon: Bot,
    color: "bg-purple-500/10 text-purple-400",
  },
  {
    title: "Generate Report",
    description: "Create maintenance reports",
    icon: FileText,
    color: "bg-green-500/10 text-green-400",
  },
  {
    title: "Add Machine",
    description: "Register a new machine",
    icon: Factory,
    color: "bg-orange-500/10 text-orange-400",
  },
  {
    title: "View Analytics",
    description: "Production insights",
    icon: BarChart3,
    color: "bg-cyan-500/10 text-cyan-400",
  },
];

export default function QuickActions() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg"
    >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Quick Actions
          </h2>

          <p className="text-sm text-slate-400">
            Frequently used operations
          </p>
        </div>

        <button className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-blue-500 hover:text-white">
          Customize
        </button>
      </div>

      {/* Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <motion.button
              key={action.title}
              whileHover={{
                y: -6,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="group rounded-2xl border border-slate-800 bg-slate-950 p-5 text-left transition hover:border-blue-500"
            >
              <div
                className={`mb-5 inline-flex rounded-xl p-4 ${action.color}`}
              >
                <Icon size={24} />
              </div>

              <h3 className="text-lg font-semibold text-white">
                {action.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                {action.description}
              </p>

              <div className="mt-6 flex items-center gap-2 text-blue-400 opacity-0 transition group-hover:opacity-100">
                <span className="text-sm font-medium">
                  Open
                </span>

                <ArrowRight size={16} />
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}