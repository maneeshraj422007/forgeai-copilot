import { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  Wrench,
  Lightbulb,
  Languages,
  Save,
} from "lucide-react";

export default function AISettings({ settings }) {
  const [formData, setFormData] = useState(settings);

  const toggle = (field) => {
    setFormData((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSave = () => {
    console.log("AI Settings:", formData);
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
            AI Settings
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Configure ForgeAI intelligence and automation.
          </p>
        </div>

        <div className="rounded-full bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-400">
          Gemini AI
        </div>

      </div>

      {/* Toggles */}

      <div className="space-y-5">

        <ToggleCard
          icon={Brain}
          title="Enable Gemini AI"
          description="Use Gemini AI for factory insights."
          enabled={formData.geminiEnabled}
          onToggle={() => toggle("geminiEnabled")}
        />

        <ToggleCard
          icon={Wrench}
          title="Predictive Maintenance"
          description="Predict equipment failures automatically."
          enabled={formData.predictiveMaintenance}
          onToggle={() => toggle("predictiveMaintenance")}
        />

        <ToggleCard
          icon={Sparkles}
          title="Auto Insights"
          description="Generate automatic executive summaries."
          enabled={formData.autoInsights}
          onToggle={() => toggle("autoInsights")}
        />

        <ToggleCard
          icon={Lightbulb}
          title="Smart Suggestions"
          description="Recommend production improvements."
          enabled={formData.smartSuggestions}
          onToggle={() => toggle("smartSuggestions")}
        />

      </div>

      {/* Confidence */}

      <div className="mt-8">

        <label className="mb-3 block text-sm text-slate-400">
          AI Confidence Threshold
        </label>

        <input
          type="range"
          min="50"
          max="100"
          value={formData.confidenceThreshold}
          onChange={(e) =>
            setFormData({
              ...formData,
              confidenceThreshold: Number(e.target.value),
            })
          }
          className="w-full accent-cyan-500"
        />

        <div className="mt-2 flex justify-between text-sm">
          <span className="text-slate-500">50%</span>

          <span className="font-semibold text-cyan-400">
            {formData.confidenceThreshold}%
          </span>

          <span className="text-slate-500">100%</span>
        </div>

      </div>

      {/* Language */}

      <div className="mt-8">

        <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
          <Languages
            size={16}
            className="text-cyan-400"
          />
          AI Language
        </label>

        <select
          value={formData.language}
          onChange={(e) =>
            setFormData({
              ...formData,
              language: e.target.value,
            })
          }
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-500"
        >
          <option>English</option>
          <option>Hindi</option>
          <option>Telugu</option>
          <option>Japanese</option>
          <option>German</option>
        </select>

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

/* ------------------------------------------------ */

function ToggleCard({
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