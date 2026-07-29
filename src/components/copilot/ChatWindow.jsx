import { motion } from "framer-motion";
import {
  Bot,
  User,
  CheckCircle2,
  Clock3,
} from "lucide-react";

import { useCopilot } from "../../context/CopilotContext";
import AIInsightCard from "./AIInsightCard";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow() {
  const {
    messages,
    isTyping,
  } = useCopilot();

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 px-6 py-5">

        <div>
          <h2 className="text-xl font-semibold text-white">
            Conversation
          </h2>

          <p className="text-sm text-slate-400">
            ForgeAI remembers the current conversation
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400">
          <CheckCircle2 size={16} />
          AI Online
        </div>

      </div>

      {/* Chat Messages */}
      <div className="max-h-[700px] space-y-6 overflow-y-auto p-6">

        {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.08,
            }}
            className={`flex ${
              message.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`flex max-w-4xl gap-4 ${
                message.sender === "user"
                  ? "flex-row-reverse"
                  : ""
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                  message.sender === "ai"
                    ? "bg-blue-600"
                    : "bg-slate-700"
                }`}
              >
                {message.sender === "ai" ? (
                  <Bot
                    size={22}
                    className="text-white"
                  />
                ) : (
                  <User
                    size={22}
                    className="text-white"
                  />
                )}
              </div>

              {/* Message Bubble */}
              <div
                className={`rounded-3xl border p-5 ${
                  message.sender === "ai"
                    ? "border-slate-800 bg-slate-950"
                    : "border-blue-500/30 bg-blue-600/10"
                }`}
              >
                {/* Header */}
                <div className="mb-4 flex items-center gap-3">

                  <span className="font-semibold text-white">
                    {message.sender === "ai"
                      ? "ForgeAI"
                      : "You"}
                  </span>

                  {message.time && (
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock3 size={12} />
                      {message.time}
                    </span>
                  )}

                </div>

                {/* Message */}
                <p className="whitespace-pre-line leading-7 text-slate-300">
                  {message.text}
                </p>

                {/* AI Insight Widget */}
                {message.prediction && (
                  <div className="mt-6">
                    <AIInsightCard />
                  </div>
                )}

              </div>
            </div>
          </motion.div>
        ))}

        {/* Typing Indicator */}
        {isTyping && <TypingIndicator />}

      </div>
    </div>
  );
}