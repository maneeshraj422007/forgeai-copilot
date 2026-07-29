import { motion } from "framer-motion";
import {
  UploadCloud,
  FileText,
  FileSpreadsheet,
  File,
  CheckCircle2,
  Database,
  Trash2,
} from "lucide-react";

const uploadedFiles = [
  {
    id: 1,
    name: "Machine_Manual.pdf",
    type: "PDF",
    size: "2.4 MB",
    icon: FileText,
    color: "text-red-400",
  },
  {
    id: 2,
    name: "Maintenance_Log.xlsx",
    type: "Excel",
    size: "1.1 MB",
    icon: FileSpreadsheet,
    color: "text-green-400",
  },
  {
    id: 3,
    name: "Factory_SOP.docx",
    type: "DOCX",
    size: "860 KB",
    icon: File,
    color: "text-blue-400",
  },
];

export default function UploadCard() {
  return (
    <div className="space-y-6">

      {/* Upload Area */}
      <motion.div
        whileHover={{ scale: 1.01 }}
        className="rounded-3xl border-2 border-dashed border-slate-700 bg-slate-900 p-8 text-center transition hover:border-blue-500"
      >
        <UploadCloud
          size={48}
          className="mx-auto text-blue-400"
        />

        <h2 className="mt-5 text-xl font-semibold text-white">
          Upload Documents
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          Upload manuals, SOPs, maintenance logs or production
          reports for AI analysis.
        </p>

        <button className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500">
          Browse Files
        </button>

        <p className="mt-4 text-xs text-slate-500">
          Supports PDF • DOCX • XLSX • TXT
        </p>
      </motion.div>

      {/* AI Knowledge Status */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-emerald-500/10 p-3">
            <Database
              size={22}
              className="text-emerald-400"
            />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              AI Knowledge Base
            </h3>

            <p className="text-sm text-slate-400">
              Documents indexed and ready
            </p>
          </div>

        </div>

        <div className="mt-6 rounded-xl bg-emerald-500/10 p-4">

          <div className="flex items-center gap-2">

            <CheckCircle2
              size={18}
              className="text-emerald-400"
            />

            <span className="font-medium text-emerald-400">
              Ready for AI Questions
            </span>

          </div>

        </div>

      </div>

      {/* Uploaded Files */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">

        <h2 className="mb-5 text-lg font-semibold text-white">
          Uploaded Files
        </h2>

        <div className="space-y-4">

          {uploadedFiles.map((file) => {
            const Icon = file.icon;

            return (
              <motion.div
                key={file.id}
                whileHover={{ x: 4 }}
                className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950 p-4"
              >

                <div className="flex items-center gap-4">

                  <div className="rounded-xl bg-slate-800 p-3">
                    <Icon
                      className={file.color}
                      size={22}
                    />
                  </div>

                  <div>

                    <h3 className="font-medium text-white">
                      {file.name}
                    </h3>

                    <p className="text-sm text-slate-400">
                      {file.type} • {file.size}
                    </p>

                  </div>

                </div>

                <button className="rounded-lg p-2 transition hover:bg-red-500/10">
                  <Trash2
                    size={18}
                    className="text-red-400"
                  />
                </button>

              </motion.div>
            );
          })}

        </div>

      </div>

    </div>
  );
}