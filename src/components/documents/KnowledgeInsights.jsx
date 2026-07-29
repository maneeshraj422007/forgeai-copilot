import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  Database,
  Clock3,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

export default function KnowledgeInsights({ stats }) {
  const cards = [
    {
      title: "Knowledge Score",
      value: `${stats.aiKnowledgeScore}%`,
      icon: Brain,
      color: "from-violet-500 to-purple-600",
    },
    {
      title: "AI Indexed",
      value: stats.aiIndexed,
      icon: Database,
      color: "from-cyan-500 to-blue-600",
    },
    {
      title: "Avg Confidence",
      value: `${stats.averageConfidence}%`,
      icon: ShieldCheck,
      color: "from-emerald-500 to-green-600",
    },
    {
      title: "Last Updated",
      value: stats.lastUpdated,
      icon: Clock3,
      color: "from-amber-500 to-orange-600",
    },
  ];

  const recommendations = [
    "3 new manuals are ready for semantic indexing.",
    "Quality documents have lower AI coverage than other categories.",
    "Re-index maintenance reports to improve AI search accuracy.",
    "Knowledge base health is excellent and ready for Copilot.",
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

        <div className="flex items-center gap-3">

          <div className="rounded-2xl bg-violet-500/10 p-3">
            <Sparkles
              className="text-violet-400"
              size={24}
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              AI Knowledge Insights
            </h2>

            <p className="text-sm text-slate-400">
              Live analysis of your industrial knowledge base
            </p>
          </div>

        </div>

      </div>

      {/* KPI Cards */}
      <div className="grid gap-5 md:grid-cols-2">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-5"
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-slate-400">
                    {card.title}
                  </p>

                  <h3 className="mt-2 text-3xl font-bold text-white">
                    {card.value}
                  </h3>
                </div>

                <div
                  className={`rounded-2xl bg-gradient-to-r ${card.color} p-4`}
                >
                  <Icon
                    size={24}
                    className="text-white"
                  />
                </div>

              </div>
            </motion.div>
          );
        })}

      </div>

      {/* Knowledge Health */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

        <div className="mb-4 flex items-center gap-2">
          <TrendingUp
            size={20}
            className="text-emerald-400"
          />

          <h3 className="text-lg font-semibold text-white">
            Knowledge Base Health
          </h3>
        </div>

        <div className="mb-3 flex justify-between text-sm">
          <span className="text-slate-400">
            Overall Readiness
          </span>

          <span className="text-white">
            {stats.aiKnowledgeScore}%
          </span>
        </div>

        <div className="h-3 rounded-full bg-slate-800">

          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${stats.aiKnowledgeScore}%`,
            }}
            transition={{ duration: 1 }}
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-500"
          />

        </div>

        <p className="mt-3 text-sm text-slate-400">
          Your documents are well prepared for AI-powered semantic search and
          Copilot responses.
        </p>

      </div>

      {/* AI Recommendations */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <Brain
            size={20}
            className="text-cyan-400"
          />

          <h3 className="text-lg font-semibold text-white">
            AI Recommendations
          </h3>
        </div>

        <div className="space-y-4">

          {recommendations.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-2xl bg-slate-950 p-4"
            >
              <CheckCircle2
                size={18}
                className="mt-0.5 text-emerald-400"
              />

              <p className="text-sm text-slate-300">
                {item}
              </p>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}