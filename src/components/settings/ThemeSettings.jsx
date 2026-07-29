import { useState } from "react";
import { motion } from "framer-motion";
import {
  Palette,
  Moon,
  Sun,
  Monitor,
  Sparkles,
  LayoutGrid,
  Save,
} from "lucide-react";

export default function ThemeSettings({ settings }) {
  const [theme, setTheme] = useState(settings);

  const updateField = (field, value) => {
    setTheme((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    console.log("Theme Settings:", theme);
    // Backend Integration Later
  };

  const accentColors = [
    "cyan",
    "blue",
    "emerald",
    "violet",
    "orange",
    "red",
  ];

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
            Appearance Settings
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Customize the ForgeAI dashboard appearance.
          </p>
        </div>

        <div className="rounded-full bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-400">
          UI
        </div>

      </div>

      {/* Theme */}

      <SectionTitle
        icon={Palette}
        title="Theme"
      />

      <div className="mb-8 grid gap-4 md:grid-cols-3">

        <ThemeCard
          icon={Sun}
          title="Light"
          active={theme.theme === "light"}
          onClick={() => updateField("theme", "light")}
        />

        <ThemeCard
          icon={Moon}
          title="Dark"
          active={theme.theme === "dark"}
          onClick={() => updateField("theme", "dark")}
        />

        <ThemeCard
          icon={Monitor}
          title="System"
          active={theme.theme === "system"}
          onClick={() => updateField("theme", "system")}
        />

      </div>

      {/* Accent Color */}

      <SectionTitle
        icon={Palette}
        title="Accent Color"
      />

      <div className="mb-8 flex flex-wrap gap-4">

        {accentColors.map((color) => (
          <ColorButton
            key={color}
            color={color}
            selected={theme.accentColor === color}
            onClick={() =>
              updateField("accentColor", color)
            }
          />
        ))}

      </div>

      {/* Toggles */}

      <SectionTitle
        icon={LayoutGrid}
        title="Display Options"
      />

      <div className="space-y-5">

        <ToggleRow
          icon={Sparkles}
          title="Animations"
          description="Enable interface animations."
          enabled={theme.animations}
          onToggle={() =>
            updateField(
              "animations",
              !theme.animations
            )
          }
        />

        <ToggleRow
          icon={LayoutGrid}
          title="Compact Mode"
          description="Reduce spacing for more content."
          enabled={theme.compactMode}
          onToggle={() =>
            updateField(
              "compactMode",
              !theme.compactMode
            )
          }
        />

      </div>

      {/* Preview */}

      <div className="mt-8 rounded-2xl bg-slate-950 p-5">

        <h3 className="mb-4 font-semibold text-white">
          Current Selection
        </h3>

        <div className="grid gap-4 md:grid-cols-4">

          <PreviewCard
            title="Theme"
            value={theme.theme}
          />

          <PreviewCard
            title="Accent"
            value={theme.accentColor}
          />

          <PreviewCard
            title="Animations"
            value={
              theme.animations
                ? "Enabled"
                : "Disabled"
            }
          />

          <PreviewCard
            title="Compact"
            value={
              theme.compactMode
                ? "Enabled"
                : "Disabled"
            }
          />

        </div>

      </div>

      {/* Save */}

      <div className="mt-8 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-cyan-600 px-6 py-3 text-white transition hover:bg-cyan-500"
        >
          <Save size={18} />
          Save Changes
        </button>

      </div>
    </motion.div>
  );
}

/* ------------------------------------------------ */

function SectionTitle({ icon: Icon, title }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <Icon
        size={18}
        className="text-cyan-400"
      />
      <h3 className="font-semibold text-white">
        {title}
      </h3>
    </div>
  );
}

/* ------------------------------------------------ */

function ThemeCard({
  icon: Icon,
  title,
  active,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-2xl border p-6 transition ${
        active
          ? "border-cyan-500 bg-cyan-500/10"
          : "border-slate-700 bg-slate-950"
      }`}
    >
      <Icon
        className="mx-auto mb-3 text-cyan-400"
        size={28}
      />

      <p className="font-medium text-white">
        {title}
      </p>
    </button>
  );
}

/* ------------------------------------------------ */

function ToggleRow({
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
          <h4 className="font-medium text-white">
            {title}
          </h4>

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

/* ------------------------------------------------ */

function PreviewCard({
  title,
  value,
}) {
  return (
    <div className="rounded-xl bg-slate-900 p-4 text-center">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h4 className="mt-2 font-semibold capitalize text-cyan-400">
        {value}
      </h4>

    </div>
  );
}

/* ------------------------------------------------ */

function ColorButton({
  color,
  selected,
  onClick,
}) {
  const colors = {
    cyan: "bg-cyan-500",
    blue: "bg-blue-500",
    emerald: "bg-emerald-500",
    violet: "bg-violet-500",
    orange: "bg-orange-500",
    red: "bg-red-500",
  };

  return (
    <button
      onClick={onClick}
      className={`h-10 w-10 rounded-full border-4 transition ${
        selected
          ? "border-white"
          : "border-transparent"
      } ${colors[color]}`}
    />
  );
}