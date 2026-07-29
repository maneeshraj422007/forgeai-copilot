import { Search, SlidersHorizontal, Brain, ArrowUpDown } from "lucide-react";

export default function DocumentSearch({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedType,
  setSelectedType,
  aiOnly,
  setAiOnly,
  sortBy,
  setSortBy,
  categories,
  types,
}) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-semibold text-white">
            Document Explorer
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Search and filter your industrial knowledge base.
          </p>
        </div>

        <div className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          AI Search Ready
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
          placeholder="Search manuals, SOPs, reports..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition focus:border-blue-500"
        />

      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-4 lg:grid-cols-4">

        {/* Category */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <SlidersHorizontal size={15} />
            Category
          </label>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-blue-500"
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

        {/* Type */}
        <div>
          <label className="mb-2 text-sm text-slate-400">
            File Type
          </label>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-blue-500"
          >
            {types.map((type) => (
              <option
                key={type}
                value={type}
              >
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <ArrowUpDown size={15} />
            Sort
          </label>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-blue-500"
          >
            <option value="newest">Newest</option>
            <option value="name">Name</option>
            <option value="confidence">AI Confidence</option>
            <option value="size">File Size</option>
          </select>
        </div>

        {/* AI Toggle */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <Brain size={15} />
            AI Filter
          </label>

          <button
            onClick={() => setAiOnly(!aiOnly)}
            className={`flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 transition ${
              aiOnly
                ? "border-blue-500 bg-blue-500 text-white"
                : "border-slate-700 bg-slate-950 text-slate-300 hover:border-blue-500"
            }`}
          >
            <Brain size={16} />
            {aiOnly ? "AI Indexed Only" : "Show All"}
          </button>
        </div>

      </div>

    </div>
  );
}