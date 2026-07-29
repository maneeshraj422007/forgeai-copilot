import { motion } from "framer-motion";
import {
  FileText,
  Wrench,
  AlertTriangle,
  BarChart3,
  BrainCircuit,
  ArrowRight,
} from "lucide-react";

import { useCopilot } from "../../context/CopilotContext";

const prompts = [
  {
    title: "Summarize Machine Manual",
    prompt:
      "Summarize the uploaded machine manual and highlight maintenance schedules, safety precautions, and operating instructions.",
    description:
      "Extract key maintenance schedules and safety instructions.",
    icon: FileText,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Predict Machine Failure",
    prompt:
      "Predict possible failure for Machine B using the latest sensor readings, vibration trends, and maintenance history.",
    description:
      "Analyse sensor trends and estimate potential failures.",
    icon: BrainCircuit,
    color: "text-violet-400",
    bg: "bg-violet-500/10",
  },
  {
    title: "Generate Maintenance Report",
    prompt:
      "Generate a complete preventive maintenance report for all active production machines.",
    description:
      "Create a detailed maintenance report with AI insights.",
    icon: Wrench,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Explain Today's Alerts",
    prompt:
      "Explain today's production alerts and recommend corrective actions.",
    description:
      "Understand why AI generated today's factory alerts.",
    icon: AlertTriangle,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    title: "Production Analytics",
    prompt:
      "Analyse today's production efficiency and identify bottlenecks affecting overall output.",
    description:
      "Review production efficiency and identify bottlenecks.",
    icon: BarChart3,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
];

export default function PromptSuggestions() {
  const { setInput } = useCopilot();

  const handlePromptClick = (prompt) => {
    setInput(prompt);
  };

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-white">
          Suggested AI Tasks
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Choose one of the common industrial AI workflows to get started.
        </p>
      </div>

      {/* Prompt Grid */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {prompts.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.button
              key={item.title}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -6,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              onClick={() => handlePromptClick(item.prompt)}
              className="group rounded-2xl border border-slate-800 bg-slate-950 p-5 text-left transition-all duration-300 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10"
            >
              {/* Icon */}
              <div
                className={`mb-4 inline-flex rounded-xl p-3 ${item.bg}`}
              >
                <Icon
                  className={item.color}
                  size={22}
                />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {item.description}
              </p>

              {/* Footer */}
              <div className="mt-6 flex items-center gap-2 text-blue-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm font-medium">
                  Use this prompt
                </span>

                <ArrowRight size={16} />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}