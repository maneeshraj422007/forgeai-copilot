import { motion } from "framer-motion";
import {
  Paperclip,
  Send,
  Mic,
  Sparkles,
} from "lucide-react";

import { useCopilot } from "../../context/CopilotContext";

export default function ChatInput() {
  const {
    input,
    setInput,
    sendMessage,
  } = useCopilot();

  const handleSend = () => {
    if (!input.trim()) return;

    sendMessage(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-xl"
    >
      {/* AI Tip */}
      <div className="mb-4 flex items-center gap-2 rounded-xl bg-blue-500/10 px-4 py-3 text-sm text-blue-300">
        <Sparkles size={16} />

        Ask about machine manuals, maintenance logs,
        production analytics or SOP documents.
      </div>

      {/* Input Area */}
      <div className="flex items-end gap-4">

        {/* Upload */}
        <button
          className="rounded-xl border border-slate-700 bg-slate-950 p-3 transition hover:border-blue-500"
          title="Attach Document"
        >
          <Paperclip
            className="text-slate-400"
            size={20}
          />
        </button>

        {/* Text Area */}
        <div className="flex-1">
          <textarea
            rows={2}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask ForgeAI anything..."
            maxLength={1000}
            className="w-full resize-none rounded-2xl border border-slate-700 bg-slate-950 p-4 text-white placeholder:text-slate-500 outline-none transition focus:border-blue-500"
          />
        </div>

        {/* Voice */}
        <button
          className="rounded-xl border border-slate-700 bg-slate-950 p-3 transition hover:border-blue-500"
          title="Voice Input"
        >
          <Mic
            className="text-slate-400"
            size={20}
          />
        </button>

        {/* Send */}
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className={`rounded-xl p-4 transition ${
            input.trim()
              ? "bg-blue-600 hover:bg-blue-500"
              : "cursor-not-allowed bg-slate-700"
          }`}
          title="Send Message"
        >
          <Send
            className="text-white"
            size={20}
          />
        </button>

      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">

        <span className="text-sm text-slate-500">
          PDF • DOCX • XLSX • TXT Supported
        </span>

        <span
          className={`text-sm ${
            input.length > 900
              ? "text-amber-400"
              : "text-slate-500"
          }`}
        >
          {input.length}/1000
        </span>

      </div>
    </motion.div>
  );
}