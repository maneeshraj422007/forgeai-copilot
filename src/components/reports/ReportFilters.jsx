import {
  FileText,
  Sparkles,
  AlertTriangle,
  FileSpreadsheet,
  FileArchive,
  BarChart3,
} from "lucide-react";

export default function ReportFilters({
  reports,
  categories,
  selectedCategory,
  setSelectedCategory,
}) {
  const completed = reports.filter(
    (report) => report.status === "Completed"
  ).length;

  const scheduled = reports.filter(
    (report) => report.status === "Scheduled"
  ).length;

  const pending = reports.filter(
    (report) => report.status === "Pending Review"
  ).length;

  const aiReports = reports.filter(
    (report) => report.aiGenerated
  ).length;

  const manualReports = reports.length - aiReports;

  const pdfReports = reports.filter(
    (report) => report.format === "PDF"
  ).length;

  const excelReports = reports.filter(
    (report) => report.format === "Excel"
  ).length;

  const criticalReports = reports.filter(
    (report) => report.priority === "Critical"
  ).length;

  return (
    <aside className="space-y-6">

      {/* Categories */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <FileText
            size={18}
            className="text-cyan-400"
          />

          <h3 className="font-semibold text-white">
            Categories
          </h3>
        </div>

        <div className="space-y-2">

          {categories.map((category) => {

            const count =
              category === "All"
                ? reports.length
                : reports.filter(
                    (report) =>
                      report.category === category
                  ).length;

            return (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 transition ${
                  selectedCategory === category
                    ? "bg-cyan-600 text-white"
                    : "hover:bg-slate-800 text-slate-300"
                }`}
              >
                <span>{category}</span>

                <span className="rounded-full bg-slate-800 px-2 py-1 text-xs">
                  {count}
                </span>

              </button>
            );

          })}

        </div>

      </div>

      {/* Status Summary */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5">
          <h3 className="font-semibold text-white">
            Report Status
          </h3>
        </div>

        <div className="space-y-3">

          <StatusItem
            color="emerald"
            label="Completed"
            value={completed}
          />

          <StatusItem
            color="blue"
            label="Scheduled"
            value={scheduled}
          />

          <StatusItem
            color="amber"
            label="Pending Review"
            value={pending}
          />

        </div>

      </div>

      {/* AI Reports */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <Sparkles
            size={18}
            className="text-violet-400"
          />

          <h3 className="font-semibold text-white">
            AI Reports
          </h3>
        </div>

        <SummaryCard
          label="AI Generated"
          value={aiReports}
        />

        <div className="mt-3" />

        <SummaryCard
          label="Manual Reports"
          value={manualReports}
        />

      </div>

      {/* File Formats */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5">
          <h3 className="font-semibold text-white">
            File Formats
          </h3>
        </div>

        <FormatItem
          icon={FileArchive}
          label="PDF"
          value={pdfReports}
        />

        <FormatItem
          icon={FileSpreadsheet}
          label="Excel"
          value={excelReports}
        />

      </div>

      {/* Priority */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">

          <AlertTriangle
            size={18}
            className="text-red-400"
          />

          <h3 className="font-semibold text-white">
            Critical Reports
          </h3>

        </div>

        <div className="rounded-2xl bg-slate-950 p-5 text-center">

          <p className="text-4xl font-bold text-red-400">
            {criticalReports}
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Require Immediate Review
          </p>

        </div>

      </div>

      {/* Quick Stats */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">

          <BarChart3
            size={18}
            className="text-cyan-400"
          />

          <h3 className="font-semibold text-white">
            Quick Stats
          </h3>

        </div>

        <SummaryCard
          label="Total Reports"
          value={reports.length}
        />

      </div>

    </aside>
  );
}

/* ---------- Small Components ---------- */

function SummaryCard({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-950 p-4 flex items-center justify-between">
      <span className="text-slate-400">
        {label}
      </span>

      <span className="font-semibold text-white">
        {value}
      </span>
    </div>
  );
}

function StatusItem({
  color,
  label,
  value,
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">

      <span
        className={`text-${color}-400`}
      >
        {label}
      </span>

      <span className="text-white">
        {value}
      </span>

    </div>
  );
}

function FormatItem({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="mb-3 flex items-center justify-between rounded-xl bg-slate-950 p-3">

      <div className="flex items-center gap-2">

        <Icon
          size={17}
          className="text-cyan-400"
        />

        <span className="text-slate-300">
          {label}
        </span>

      </div>

      <span className="font-semibold text-white">
        {value}
      </span>

    </div>
  );
}