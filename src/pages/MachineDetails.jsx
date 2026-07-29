import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  machines,
  maintenanceTimeline,
} from "../data/machines";

import MachineHeader from "../components/machine-details/MachineHeader";
import MachineOverview from "../components/machine-details/MachineOverview";
import SensorGrid from "../components/machines/SensorGrid";
import SensorCharts from "../components/machine-details/SensorCharts";
import AIInsights from "../components/machine-details/AIInsights";
import MaintenanceTimeline from "../components/machine-details/MaintenanceTimeline";
import Specifications from "../components/machine-details/Specifications";
import AlertsPanel from "../components/machine-details/AlertsPanel";
import ConnectivityCard from "../components/machine-details/ConnectivityCard";

export default function MachineDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const machine = useMemo(
    () => machines.find((m) => String(m.id) === String(id)),
    [id]
  );

  if (!machine) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10 text-center shadow-xl">
          <h2 className="text-3xl font-bold text-white">
            Machine Not Found
          </h2>

          <p className="mt-3 text-slate-400">
            The requested machine could not be located.
          </p>

          <button
            onClick={() => navigate("/machines")}
            className="mt-8 rounded-xl bg-cyan-600 px-6 py-3 text-white transition hover:bg-cyan-500"
          >
            Back to Machines
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <MachineHeader
        machine={machine}
        onBack={() => navigate("/machines")}
      />

      {/* KPI Cards */}
      <MachineOverview machine={machine} />

      {/* Sensors */}
      <SensorGrid machine={machine} />

      {/* Charts + AI */}
      <div className="grid gap-8 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SensorCharts machine={machine} />
        </div>

        <AIInsights machine={machine} />
      </div>

      {/* Maintenance + Specifications */}
      <div className="grid gap-8 xl:grid-cols-2">
        <MaintenanceTimeline
          timeline={maintenanceTimeline}
        />

        <Specifications machine={machine} />
      </div>

      {/* Alerts + Connectivity */}
      <div className="grid gap-8 xl:grid-cols-2">
        <AlertsPanel />

        <ConnectivityCard machine={machine} />
      </div>
    </div>
  );
}