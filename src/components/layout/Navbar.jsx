import { Bell, Search, Sparkles, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between px-8">

        {/* Left */}
        <div>
          <h1 className="text-3xl font-bold text-white">
            Command Center
          </h1>

          <p className="text-sm text-slate-400">
            Monitor your smart factory in real time
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">

          {/* Search */}
          <div className="relative hidden lg:block">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              placeholder="Search machines, reports..."
              className="w-80 rounded-xl border border-slate-700 bg-slate-900 py-3 pl-11 pr-20 text-white outline-none transition focus:border-blue-500"
            />

            <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded bg-slate-800 px-2 py-1 text-xs text-slate-400">
              Ctrl K
            </span>
          </div>

          {/* AI Search */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white shadow-lg transition hover:bg-blue-500"
          >
            <Sparkles size={18} />
            AI Search
          </motion.button>

          {/* Notification */}
          <button className="relative rounded-xl border border-slate-700 bg-slate-900 p-3 transition hover:border-blue-500">
            <Bell className="text-white" size={20} />

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              3
            </span>
          </button>

          {/* User */}
          <button className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 transition hover:border-blue-500">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
              A
            </div>

            <div className="hidden text-left xl:block">
              <p className="font-medium text-white">
                Admin
              </p>

              <p className="text-xs text-slate-400">
                Factory Manager
              </p>
            </div>

            <ChevronDown className="text-slate-400" size={18} />
          </button>

        </div>
      </div>
    </header>
  );
}