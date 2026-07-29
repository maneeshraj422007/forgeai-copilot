import { motion } from "framer-motion";
import { Sparkles, Plus } from "lucide-react";

import ChatWindow from "../components/copilot/ChatWindow";
import PromptSuggestions from "../components/copilot/PromptSuggestions";
import ChatInput from "../components/copilot/ChatInput";
import UploadCard from "../components/copilot/UploadCard";
import ChatHistorySidebar from "../components/copilot/ChatHistorySidebar";

export default function AICopilot() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-5 rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-4 py-2 text-blue-400">
            <Sparkles size={16} />
            ForgeAI Copilot
          </div>

          <h1 className="text-4xl font-bold text-white">
            Industrial AI Assistant
          </h1>

          <p className="mt-3 max-w-3xl text-slate-400">
            Upload machine manuals, analyse maintenance logs,
            generate reports and ask technical questions using AI.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-500">
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="grid gap-6 xl:grid-cols-12">
        <div className="xl:col-span-3">
  <ChatHistorySidebar />
</div>

  <div className="xl:col-span-3">
  <UploadCard />
</div>

  <div className="xl:col-span-6">
  <ChatWindow />
  <ChatInput />
</div>
</div>
    </motion.div>
  );
}