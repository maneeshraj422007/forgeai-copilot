import { motion } from "framer-motion";
import {
  FileText,
  FileSpreadsheet,
  File,
  Brain,
  Eye,
  Download,
  Trash2,
  Calendar,
  HardDrive,
  Tag,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

const getFileIcon = (type) => {
  switch (type) {
    case "PDF":
      return {
        icon: FileText,
        color: "text-red-400",
        bg: "bg-red-500/10",
      };

    case "Excel":
      return {
        icon: FileSpreadsheet,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
      };

    case "DOCX":
      return {
        icon: File,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
      };

    default:
      return {
        icon: File,
        color: "text-slate-400",
        bg: "bg-slate-700",
      };
  }
};

const getStatus = (status) => {
  switch (status) {
    case "Ready":
      return {
        icon: CheckCircle2,
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
      };

    case "Processing":
      return {
        icon: Loader2,
        color: "text-amber-400",
        bg: "bg-amber-500/10",
      };

    case "Indexing":
      return {
        icon: Loader2,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
      };

    default:
      return {
        icon: AlertCircle,
        color: "text-red-400",
        bg: "bg-red-500/10",
      };
  }
};

export default function DocumentCard({ document }) {
  const fileType = getFileIcon(document.type);
  const status = getStatus(document.status);

  const FileIcon = fileType.icon;
  const StatusIcon = status.icon;

  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.01,
      }}
      transition={{
        duration: 0.25,
      }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl transition-all hover:border-blue-500 hover:shadow-blue-500/10"
    >
      {/* Header */}
      <div className="flex items-start justify-between">

        <div className="flex gap-4">

          <div
            className={`rounded-2xl p-4 ${fileType.bg}`}
          >
            <FileIcon
              className={fileType.color}
              size={28}
            />
          </div>

          <div>

            <h3 className="text-lg font-semibold text-white">
              {document.name}
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              {document.category}
            </p>

          </div>

        </div>

        <div
          className={`flex items-center gap-2 rounded-full px-3 py-2 ${status.bg}`}
        >
          <StatusIcon
            size={15}
            className={`${status.color} ${
              document.status !== "Ready"
                ? "animate-spin"
                : ""
            }`}
          />

          <span
            className={`text-xs font-medium ${status.color}`}
          >
            {document.status}
          </span>
        </div>

      </div>

      {/* File Details */}
      <div className="mt-6 grid gap-3 text-sm text-slate-400">

        <div className="flex items-center gap-2">
          <HardDrive size={16} />
          {document.size}
        </div>

        <div className="flex items-center gap-2">
          <Calendar size={16} />
          Uploaded {document.uploadedAt}
        </div>

        <div className="flex items-center gap-2">
          <Tag size={16} />
          Version {document.version}
        </div>

      </div>

      {/* AI Section */}
      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950 p-4">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2">

            <Brain
              size={18}
              className="text-violet-400"
            />

            <span className="text-sm font-medium text-white">
              AI Analysis
            </span>

          </div>

          {document.aiIndexed ? (
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
              Indexed
            </span>
          ) : (
            <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-400">
              Pending
            </span>
          )}

        </div>

        <div className="mt-5">

          <div className="mb-2 flex justify-between text-sm">

            <span className="text-slate-400">
              Confidence
            </span>

            <span className="text-white">
              {document.confidence}%
            </span>

          </div>

          <div className="h-2 rounded-full bg-slate-800">

            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-emerald-500"
              style={{
                width: `${document.confidence}%`,
              }}
            />

          </div>

        </div>

      </div>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-2">

        {document.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300"
          >
            {tag}
          </span>
        ))}

      </div>

      {/* Footer */}
      <div className="mt-7 flex items-center justify-between border-t border-slate-800 pt-5">

        <span className="text-xs text-slate-500">
          Viewed {document.lastViewed}
        </span>

        <div className="flex gap-2">

          <button className="rounded-xl bg-slate-800 p-3 transition hover:bg-blue-600">
            <Eye
              size={18}
              className="text-white"
            />
          </button>

          <button className="rounded-xl bg-slate-800 p-3 transition hover:bg-emerald-600">
            <Download
              size={18}
              className="text-white"
            />
          </button>

          <button className="rounded-xl bg-slate-800 p-3 transition hover:bg-red-600">
            <Trash2
              size={18}
              className="text-white"
            />
          </button>

        </div>

      </div>

    </motion.div>
  );
}