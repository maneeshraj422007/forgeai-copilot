import { useMemo, useState } from "react";

import {
  machines,
  machineStatus,
  machineTypes,
  productionLines,
  machineStats,
} from "../data/machines";

import MachineCard from "../components/machines/MachineCard";
import MachineSearch from "../components/machines/MachineSearch";
import MachineFilters from "../components/machines/MachineFilters";
import HealthScore from "../components/machines/HealthScore";

export default function Machines() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedLine, setSelectedLine] = useState("All");
  const [selectedRisk, setSelectedRisk] = useState("All");
  const [sortBy, setSortBy] = useState("health");

  const filteredMachines = useMemo(() => {
    let data = [...machines];

    if (searchTerm) {
      const search = searchTerm.toLowerCase();

      data = data.filter(
        (machine) =>
          machine.name.toLowerCase().includes(search) ||
          machine.machineId.toLowerCase().includes(search) ||
          machine.manufacturer.toLowerCase().includes(search)
      );
    }

    if (selectedStatus !== "All") {
      data = data.filter(
        (machine) => machine.status === selectedStatus
      );
    }

    if (selectedType !== "All") {
      data = data.filter(
        (machine) => machine.type === selectedType
      );
    }

    if (selectedLine !== "All") {
      data = data.filter(
        (machine) => machine.line === selectedLine
      );
    }

    if (selectedRisk !== "All") {
      data = data.filter(
        (machine) => machine.aiRisk === selectedRisk
      );
    }

    switch (sortBy) {
      case "health":
        data.sort((a, b) => b.health - a.health);
        break;

      case "efficiency":
        data.sort(
          (a, b) => b.efficiency - a.efficiency
        );
        break;

      case "name":
        data.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      case "status":
        data.sort((a, b) =>
          a.status.localeCompare(b.status)
        );
        break;

      case "maintenance":
        data.sort((a, b) =>
          a.maintenanceDue.localeCompare(
            b.maintenanceDue
          )
        );
        break;

      default:
        break;
    }

    return data;
  }, [
    searchTerm,
    selectedStatus,
    selectedType,
    selectedLine,
    selectedRisk,
    sortBy,
  ]);

  const handleViewDetails = (machine) => {
    console.log(machine);
    // later:
    // navigate(`/machines/${machine.id}`)
  };

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold text-white">
            Machines
          </h1>

          <p className="mt-2 text-slate-400">
            Monitor machine health, live telemetry,
            maintenance schedules and AI predictions.
          </p>

        </div>

        <button className="rounded-xl bg-cyan-600 px-5 py-3 font-medium text-white transition hover:bg-cyan-500">
          + Register Machine
        </button>

      </div>

      {/* Search */}
      <MachineSearch
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedLine={selectedLine}
        setSelectedLine={setSelectedLine}
        selectedRisk={selectedRisk}
        setSelectedRisk={setSelectedRisk}
        sortBy={sortBy}
        setSortBy={setSortBy}
        statusOptions={machineStatus}
        machineTypes={machineTypes}
        productionLines={productionLines}
      />

      {/* Dashboard */}
      <div className="grid gap-6 xl:grid-cols-4">

        {/* Sidebar */}
        <div>
          <MachineFilters
            machines={machines}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            statusOptions={machineStatus}
          />
        </div>

        {/* Content */}
        <div className="space-y-6 xl:col-span-3">

          <HealthScore
            machines={machines}
            stats={machineStats}
          />

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold text-white">
              Fleet Overview
            </h2>

            <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">
              {filteredMachines.length} Machines
            </span>

          </div>

          <div className="grid gap-6 lg:grid-cols-2">

            {filteredMachines.map((machine) => (
              <MachineCard
                key={machine.id}
                machine={machine}
                onViewDetails={handleViewDetails}
              />
            ))}

          </div>

          {filteredMachines.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900 py-16 text-center">

              <h3 className="text-xl font-semibold text-white">
                No Machines Found
              </h3>

              <p className="mt-3 text-slate-400">
                Try adjusting your search or filters.
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}