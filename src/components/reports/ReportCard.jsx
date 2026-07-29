import { motion } from "framer-motion";
import {
  FileText,
  Sparkles,
  Download,
  Eye,
  Calendar,
  HardDrive,
  CheckCircle2,
  Clock3,
  AlertTriangle,
  Brain,
} from "lucide-react";

const statusStyles = {
  Completed: "bg-emerald-500/10 text-emerald-400",
  Scheduled: "bg-blue-500/10 text-blue-400",
  "Pending Review": "bg-amber-500/10 text-amber-400",
};

const priorityStyles = {
  Low: "text-emerald-400",
  Medium: "text-amber-400",
  High: "text-orange-400",
  Critical: "text-red-400",
};

export default function ReportCard({
  report,
  onPreview,
  onDownload,
}) {
  return (
    <motion.div
      whileHover={{
        y: -5,
        scale: 1.01,
      }}
      transition={{ duration: 0.25 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl hover:border-cyan-500/40"
    >
      {/* Header */}
      <div className="flex items-start justify-between">

        <div className="flex items-start gap-4">

          <div className="rounded-2xl bg-cyan-500/10 p-3">
            <FileText
              size={26}
              className="text-cyan-400"
            />
          </div>

          <div>

            <h3 className="text-xl font-semibold text-white">
              {report.title}
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              {report.category}
            </p>

          </div>

        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            statusStyles[report.status]
          }`}
        >
          {report.status}
        </span>

      </div>

      {/* AI Badge */}
      {report.aiGenerated && (
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-violet-500/10 px-4 py-3">

          <Sparkles
            size={18}
            className="text-violet-400"
          />

          <span className="text-sm text-violet-300">
            AI Generated Report
          </span>

        </div>
      )}

      {/* Summary */}
      <div className="mt-6 rounded-2xl bg-slate-950 p-4">

        <div className="mb-2 flex items-center gap-2">

          <Brain
            size={17}
            className="text-cyan-400"
          />

          <span className="text-sm font-medium text-white">
            Executive Summary
          </span>

        </div>

        <p className="text-sm leading-6 text-slate-400">
          {report.summary}
        </p>

      </div>

      {/* Info Grid */}
      <div className="mt-6 grid grid-cols-2 gap-4">

        <div className="rounded-xl bg-slate-950 p-4">

          <div className="flex items-center gap-2 text-slate-400">
            <Calendar size={16} />
            Generated
          </div>

          <p className="mt-2 text-sm font-medium text-white">
            {report.generatedOn}
          </p>

        </div>

        <div className="rounded-xl bg-slate-950 p-4">

          <div className="flex items-center gap-2 text-slate-400">
            <HardDrive size={16} />
            File Size
          </div>

          <p className="mt-2 text-sm font-medium text-white">
            {report.size}
          </p>

        </div>

        <div className="rounded-xl bg-slate-950 p-4">

          <div className="flex items-center gap-2 text-slate-400">
            <CheckCircle2 size={16} />
            Confidence
          </div>

          <p className="mt-2 text-xl font-bold text-emerald-400">
            {report.confidence}%
          </p>

        </div>

        <div className="rounded-xl bg-slate-950 p-4">

          <div className="flex items-center gap-2 text-slate-400">
            <AlertTriangle size={16} />
            Priority
          </div>

          <p
            className={`mt-2 font-semibold ${
              priorityStyles[report.priority]
            }`}
          >
            {report.priority}
          </p>

        </div>

      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-5">

        <div className="flex items-center gap-2 text-sm text-slate-400">

          <Clock3 size={16} />

          <span>
            {report.downloads} Downloads
          </span>

        </div>

        <div className="flex gap-3">

          <button
            onClick={() => onPreview?.(report)}
            className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2 text-white transition hover:border-cyan-500 hover:bg-cyan-500/10"
          >
            <Eye size={18} />
            Preview
          </button>

          <button
            onClick={() => onDownload?.(report)}
            className="flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2 text-white transition hover:bg-cyan-500"
          >
            <Download size={18} />
            Download
          </button>

        </div>

      </div>

    </motion.div>
  );
}