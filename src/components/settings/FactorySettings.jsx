import { useState } from "react";
import { motion } from "framer-motion";
import {
  Factory,
  MapPin,
  Globe,
  GitBranch,
  Clock3,
  Ruler,
  Save,
} from "lucide-react";

export default function FactorySettings({ settings }) {
  const [formData, setFormData] = useState(settings);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Factory Settings:", formData);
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
            Factory Settings
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Configure factory information and production preferences.
          </p>
        </div>

        <div className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-400">
          Production
        </div>
      </div>

      {/* Form */}

      <div className="grid gap-6 md:grid-cols-2">

        <InputField
          icon={Factory}
          label="Factory Name"
          value={formData.factoryName}
          onChange={(e) =>
            handleChange("factoryName", e.target.value)
          }
        />

        <InputField
          icon={MapPin}
          label="Location"
          value={formData.location}
          onChange={(e) =>
            handleChange("location", e.target.value)
          }
        />

        <SelectField
          icon={Globe}
          label="Timezone"
          value={formData.timezone}
          onChange={(e) =>
            handleChange("timezone", e.target.value)
          }
          options={[
            "Asia/Kolkata",
            "UTC",
            "Europe/London",
            "America/New_York",
            "Asia/Tokyo",
          ]}
        />

        <SelectField
          icon={Ruler}
          label="Measurement Units"
          value={formData.units}
          onChange={(e) =>
            handleChange("units", e.target.value)
          }
          options={[
            "Metric",
            "Imperial",
          ]}
        />

        <InputField
          icon={GitBranch}
          type="number"
          label="Production Lines"
          value={formData.productionLines}
          onChange={(e) =>
            handleChange(
              "productionLines",
              Number(e.target.value)
            )
          }
        />

        <InputField
          icon={Clock3}
          type="number"
          label="Number of Shifts"
          value={formData.shifts}
          onChange={(e) =>
            handleChange(
              "shifts",
              Number(e.target.value)
            )
          }
        />
      </div>

      {/* Summary */}

      <div className="mt-8 grid gap-4 md:grid-cols-3">

        <SummaryCard
          title="Production Lines"
          value={formData.productionLines}
        />

        <SummaryCard
          title="Daily Shifts"
          value={formData.shifts}
        />

        <SummaryCard
          title="Units"
          value={formData.units}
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

/* ------------------------------------------------ */

function InputField({
  icon: Icon,
  label,
  type = "text",
  value,
  onChange,
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
        <Icon
          size={16}
          className="text-cyan-400"
        />
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-500"
      />
    </div>
  );
}

/* ------------------------------------------------ */

function SelectField({
  icon: Icon,
  label,
  value,
  onChange,
  options,
}) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
        <Icon
          size={16}
          className="text-cyan-400"
        />
        {label}
      </label>

      <select
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-500"
      >
        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ------------------------------------------------ */

function SummaryCard({
  title,
  value,
}) {
  return (
    <div className="rounded-2xl bg-slate-950 p-5 text-center">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h3 className="mt-2 text-2xl font-bold text-cyan-400">
        {value}
      </h3>

    </div>
  );
}