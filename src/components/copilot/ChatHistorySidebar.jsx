import { motion } from "framer-motion";
import {
  MessageSquare,
  Clock3,
  Search,
  Plus,
  Trash2,
  MoreHorizontal,
} from "lucide-react";

const chatGroups = [
  {
    title: "Today",
    chats: [
      "Bearing Failure Analysis",
      "Machine Manual Summary",
      "Weekly Maintenance Report",
    ],
  },
  {
    title: "Yesterday",
    chats: [
      "Production Alerts Investigation",
      "Conveyor Belt Diagnostics",
    ],
  },
  {
    title: "Last Week",
    chats: [
      "Factory Efficiency Analysis",
      "Energy Consumption Report",
      "Safety SOP Review",
    ],
  },
];

export default function ChatHistorySidebar() {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-slate-800 bg-slate-900">

      {/* Header */}
      <div className="border-b border-slate-800 p-5">

        <button className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-500">
          <Plus size={18} />
          New Chat
        </button>

        <div className="relative">
          <Search
            className="absolute left-4 top-3 text-slate-500"
            size={18}
          />

          <input
            placeholder="Search conversations..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-11 pr-4 text-white outline-none transition focus:border-blue-500"
          />
        </div>

      </div>

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto p-4">

        {chatGroups.map((group) => (
          <div key={group.title} className="mb-7">

            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-wider text-slate-500">

              <Clock3 size={13} />

              {group.title}

            </div>

            <div className="space-y-2">

              {group.chats.map((chat, index) => (
                <motion.button
                  key={chat}
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    x: 4,
                  }}
                  className={`group flex w-full items-center justify-between rounded-xl p-3 text-left transition ${
                    index === 0 && group.title === "Today"
                      ? "bg-blue-600/10 border border-blue-500/30"
                      : "hover:bg-slate-800"
                  }`}
                >
                  <div className="flex items-center gap-3">

                    <div className="rounded-lg bg-slate-800 p-2">
                      <MessageSquare
                        size={16}
                        className="text-blue-400"
                      />
                    </div>

                    <div>

                      <p className="font-medium text-white">
                        {chat}
                      </p>

                      <p className="text-xs text-slate-500">
                        AI Conversation
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-1 opacity-0 transition group-hover:opacity-100">

                    <button className="rounded-lg p-2 hover:bg-slate-700">
                      <MoreHorizontal
                        size={16}
                        className="text-slate-400"
                      />
                    </button>

                    <button className="rounded-lg p-2 hover:bg-red-500/10">
                      <Trash2
                        size={16}
                        className="text-red-400"
                      />
                    </button>

                  </div>

                </motion.button>
              ))}

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}