import {
  HardDrive,
  Database,
  FileText,
  FileSpreadsheet,
  File,
  TrendingUp,
} from "lucide-react";

export default function StorageCard({ stats, documents }) {
  const totalFiles = documents.length;

  const pdfCount = documents.filter((doc) => doc.type === "PDF").length;
  const docxCount = documents.filter((doc) => doc.type === "DOCX").length;
  const excelCount = documents.filter((doc) => doc.type === "Excel").length;

  const storagePercentage = Math.round(
    (parseFloat(stats.storageUsed) / parseFloat(stats.storageTotal)) * 100
  );

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-cyan-500/10 p-3">
            <HardDrive className="text-cyan-400" size={24} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Storage Overview
            </h2>

            <p className="text-sm text-slate-400">
              Document storage analytics
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
          <TrendingUp size={15} />
          +8% this month
        </div>

      </div>

      {/* Progress */}
      <div className="mt-8">

        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-400">
            Storage Used
          </span>

          <span className="text-white">
            {stats.storageUsed} / {stats.storageTotal}
          </span>
        </div>

        <div className="h-3 rounded-full bg-slate-800">

          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500"
            style={{
              width: `${storagePercentage}%`,
            }}
          />

        </div>

        <p className="mt-3 text-sm text-slate-400">
          {storagePercentage}% of total storage utilised
        </p>

      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">

        <div className="rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-400">
                Total Documents
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                {totalFiles}
              </h3>
            </div>

            <Database
              size={30}
              className="text-blue-400"
            />

          </div>

        </div>

        <div className="rounded-2xl bg-slate-950 p-4">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-slate-400">
                AI Indexed
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                {stats.aiIndexed}
              </h3>
            </div>

            <HardDrive
              size={30}
              className="text-emerald-400"
            />

          </div>

        </div>

      </div>

      {/* File Distribution */}
      <div className="mt-8">

        <h3 className="mb-4 text-lg font-semibold text-white">
          File Distribution
        </h3>

        <div className="space-y-4">

          {/* PDF */}
          <div>

            <div className="mb-2 flex items-center justify-between">

              <div className="flex items-center gap-2">
                <FileText
                  size={18}
                  className="text-red-400"
                />

                <span className="text-slate-300">
                  PDF
                </span>
              </div>

              <span className="text-white">
                {pdfCount}
              </span>

            </div>

            <div className="h-2 rounded-full bg-slate-800">

              <div
                className="h-full rounded-full bg-red-500"
                style={{
                  width: `${(pdfCount / totalFiles) * 100}%`,
                }}
              />

            </div>

          </div>

          {/* DOCX */}
          <div>

            <div className="mb-2 flex items-center justify-between">

              <div className="flex items-center gap-2">
                <File
                  size={18}
                  className="text-blue-400"
                />

                <span className="text-slate-300">
                  DOCX
                </span>
              </div>

              <span className="text-white">
                {docxCount}
              </span>

            </div>

            <div className="h-2 rounded-full bg-slate-800">

              <div
                className="h-full rounded-full bg-blue-500"
                style={{
                  width: `${(docxCount / totalFiles) * 100}%`,
                }}
              />

            </div>

          </div>

          {/* Excel */}
          <div>

            <div className="mb-2 flex items-center justify-between">

              <div className="flex items-center gap-2">
                <FileSpreadsheet
                  size={18}
                  className="text-emerald-400"
                />

                <span className="text-slate-300">
                  Excel
                </span>
              </div>

              <span className="text-white">
                {excelCount}
              </span>

            </div>

            <div className="h-2 rounded-full bg-slate-800">

              <div
                className="h-full rounded-full bg-emerald-500"
                style={{
                  width: `${(excelCount / totalFiles) * 100}%`,
                }}
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}