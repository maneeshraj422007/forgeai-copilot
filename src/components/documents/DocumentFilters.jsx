import {
  FolderOpen,
  FileText,
  Brain,
  Clock,
  Star,
  Users,
  HardDrive,
} from "lucide-react";

export default function DocumentFilters({
  categories,
  selectedCategory,
  setSelectedCategory,
  documents,
  stats,
}) {
  const totalDocuments = documents.length;
  const aiIndexed = documents.filter((doc) => doc.aiIndexed).length;
  const recentDocuments = documents.filter(
    (doc) => doc.lastViewed === "Today"
  ).length;

  return (
    <aside className="space-y-6">

      {/* Categories */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <FolderOpen size={18} className="text-blue-400" />
          <h3 className="font-semibold text-white">
            Categories
          </h3>
        </div>

        <div className="space-y-2">

          {categories.map((category) => {
            const count =
              category === "All"
                ? totalDocuments
                : documents.filter(
                    (doc) => doc.category === category
                  ).length;

            return (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 transition ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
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

      {/* Quick Filters */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-5 flex items-center gap-2">
          <FileText size={18} className="text-cyan-400" />
          <h3 className="font-semibold text-white">
            Quick Filters
          </h3>
        </div>

        <div className="space-y-3">

          <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-yellow-400" />
              <span className="text-sm text-slate-300">
                Recent
              </span>
            </div>

            <span className="text-sm text-white">
              {recentDocuments}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
            <div className="flex items-center gap-2">
              <Brain size={16} className="text-violet-400" />
              <span className="text-sm text-slate-300">
                AI Indexed
              </span>
            </div>

            <span className="text-sm text-white">
              {aiIndexed}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
            <div className="flex items-center gap-2">
              <Star size={16} className="text-amber-400" />
              <span className="text-sm text-slate-300">
                Favorites
              </span>
            </div>

            <span className="text-sm text-white">
              8
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
            <div className="flex items-center gap-2">
              <Users size={16} className="text-emerald-400" />
              <span className="text-sm text-slate-300">
                Shared
              </span>
            </div>

            <span className="text-sm text-white">
              14
            </span>
          </div>

        </div>

      </div>

      {/* Storage Summary */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl">

        <div className="mb-4 flex items-center gap-2">
          <HardDrive size={18} className="text-green-400" />
          <h3 className="font-semibold text-white">
            Storage
          </h3>
        </div>

        <div className="mb-2 flex justify-between text-sm text-slate-400">
          <span>{stats.storageUsed}</span>
          <span>{stats.storageTotal}</span>
        </div>

        <div className="h-2 rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500"
            style={{
              width: "74%",
            }}
          />
        </div>

        <p className="mt-3 text-xs text-slate-500">
          74% of available storage is currently in use.
        </p>

      </div>

    </aside>
  );
}