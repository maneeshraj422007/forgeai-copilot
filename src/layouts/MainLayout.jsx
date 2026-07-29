import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* Sidebar */}
      <aside className="hidden w-72 border-r border-slate-800 bg-slate-950 lg:block">
        <Sidebar />
      </aside>

      {/* Main Content */}
      <main className="relative flex min-h-screen flex-1 flex-col overflow-hidden">

        {/* Background Effects */}
        <div className="absolute inset-0 -z-10 overflow-hidden">

          {/* Grid Pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `
                linear-gradient(to right, white 1px, transparent 1px),
                linear-gradient(to bottom, white 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Blue Glow */}
          <div className="absolute left-20 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

          {/* Purple Glow */}
          <div className="absolute bottom-0 right-10 h-80 w-80 rounded-full bg-violet-500/10 blur-[120px]" />

          {/* Cyan Glow */}
          <div className="absolute right-1/3 top-1/2 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />
        </div>

        {/* Navbar */}
        <Navbar />

        {/* Page */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1700px] p-8">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}