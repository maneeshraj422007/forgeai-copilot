import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Bot,
  FileText,
  Factory,
  ClipboardList,
  Settings,
  Cpu,
} from "lucide-react";

const menu = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { name: "AI Copilot", icon: Bot, path: "/copilot" },
  { name: "Documents", icon: FileText, path: "/documents" },
  { name: "Machines", icon: Factory, path: "/machines" },
  { name: "Reports", icon: ClipboardList, path: "/reports" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-950 border-r border-slate-800 flex flex-col">
      <div className="h-20 flex items-center px-6 border-b border-slate-800">
        <Cpu size={34} className="text-blue-500" />
        <div className="ml-3">
          <h1 className="font-bold text-lg text-white">ForgeAI</h1>
          <p className="text-xs text-slate-400">Industrial Copilot</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <div className="rounded-xl bg-slate-900 p-3">
          <p className="font-semibold text-white">Admin</p>
          <p className="text-sm text-slate-400">
            Factory Manager
          </p>
        </div>
      </div>
    </aside>
  );
}