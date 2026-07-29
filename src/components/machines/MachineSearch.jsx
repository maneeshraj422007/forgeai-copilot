import {
  Search,
  Factory,
  Cpu,
  Activity,
  ShieldAlert,
  ArrowUpDown,
} from "lucide-react";

export default function MachineSearch({
  searchTerm,
  setSearchTerm,
  selectedStatus,
  setSelectedStatus,
  selectedType,
  setSelectedType,
  selectedLine,
  setSelectedLine,
  selectedRisk,
  setSelectedRisk,
  sortBy,
  setSortBy,
  statusOptions,
  machineTypes,
  productionLines,
}) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-xl font-semibold text-white">
            Machine Explorer
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            Monitor and manage industrial equipment in real time.
          </p>
        </div>

        <div className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
          Live Monitoring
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
          placeholder="Search machines, IDs or manufacturers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition focus:border-cyan-500"
        />

      </div>

      {/* Filters */}
      <div className="mt-6 grid gap-4 lg:grid-cols-5">

        {/* Status */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <Activity size={15} />
            Status
          </label>

          <select
            value={selectedStatus}
            onChange={(e) =>
              setSelectedStatus(e.target.value)
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            {statusOptions.map((status) => (
              <option
                key={status}
                value={status}
              >
                {status}
              </option>
            ))}
          </select>

        </div>

        {/* Machine Type */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <Cpu size={15} />
            Machine Type
          </label>

          <select
            value={selectedType}
            onChange={(e) =>
              setSelectedType(e.target.value)
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            {machineTypes.map((type) => (
              <option
                key={type}
                value={type}
              >
                {type}
              </option>
            ))}
          </select>

        </div>

        {/* Production Line */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <Factory size={15} />
            Production Line
          </label>

          <select
            value={selectedLine}
            onChange={(e) =>
              setSelectedLine(e.target.value)
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            {productionLines.map((line) => (
              <option
                key={line}
                value={line}
              >
                {line}
              </option>
            ))}
          </select>

        </div>

        {/* AI Risk */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <ShieldAlert size={15} />
            AI Risk
          </label>

          <select
            value={selectedRisk}
            onChange={(e) =>
              setSelectedRisk(e.target.value)
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

        </div>

        {/* Sort */}
        <div>

          <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
            <ArrowUpDown size={15} />
            Sort By
          </label>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value)
            }
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-3 text-white outline-none focus:border-cyan-500"
          >
            <option value="health">
              Health Score
            </option>

            <option value="efficiency">
              Efficiency
            </option>

            <option value="name">
              Machine Name
            </option>

            <option value="status">
              Status
            </option>

            <option value="maintenance">
              Maintenance Due
            </option>

          </select>

        </div>

      </div>

    </div>
  );
}