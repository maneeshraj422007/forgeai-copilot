import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AICopilot from "../pages/AICopilot";
import Dashboard from "../pages/Dashboard";
import Documents from "../pages/Documents";
import Machines from "../pages/Machines";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Login from "../pages/Login";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<MainLayout />}>
        <Route index element={<Navigate to="/dashboard" />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/copilot" element={<AICopilot />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/machines" element={<Machines />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}