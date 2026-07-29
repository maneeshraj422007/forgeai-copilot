import {
  Search,
  Filter,
  FileText,
  Calendar,
  Sparkles,
} from "lucide-react";

export default function ReportSearch({
  searchTerm,
  setSearchTerm,

  selectedCategory,
  setSelectedCategory,

  selectedStatus,
  setSelectedStatus,

  selectedFormat,
  setSelectedFormat,

  aiOnly,
  setAiOnly,

  sortBy,
  setSortBy,

  categories,
  statuses,
  formats,
}) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-semibold text-white">
            Report Explorer
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Search, filter and manage AI-generated industrial reports.
          </p>
        </div>

        <div className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
          AI Reporting
        </div>

      </div>

      {/* Search */}
      <div className="relative mt-6">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          type="text"
          placeholder="Search reports..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition focus:border-cyan-500"
        />

      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-4 lg:grid-cols-5">

        {/* Category */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <Filter size={15} />
            Category
          </label>

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            {categories.map((category) => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            ))}
          </select>

        </div>

        {/* Status */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <Calendar size={15} />
            Status
          </label>

          <select
            value={selectedStatus}
            onChange={(e) =>
              setSelectedStatus(e.target.value)
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            {statuses.map((status) => (
              <option
                key={status}
                value={status}
              >
                {status}
              </option>
            ))}
          </select>

        </div>

        {/* Format */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <FileText size={15} />
            Format
          </label>

          <select
            value={selectedFormat}
            onChange={(e) =>
              setSelectedFormat(e.target.value)
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            {formats.map((format) => (
              <option
                key={format}
                value={format}
              >
                {format}
              </option>
            ))}
          </select>

        </div>

        {/* AI Only */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <Sparkles size={15} />
            AI Reports
          </label>

          <button
            onClick={() => setAiOnly(!aiOnly)}
            className={`flex w-full items-center justify-center rounded-xl px-3 py-3 font-medium transition ${
              aiOnly
                ? "bg-cyan-600 text-white"
                : "border border-slate-700 bg-slate-950 text-slate-300 hover:border-cyan-500"
            }`}
          >
            {aiOnly ? "AI Only" : "All Reports"}
          </button>

        </div>

        {/* Sort */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            Sort By
          </label>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            <option value="date">Newest First</option>
            <option value="downloads">Most Downloaded</option>
            <option value="confidence">AI Confidence</option>
            <option value="title">Title (A-Z)</option>
          </select>

        </div>

      </div>

    </div>
  );
}