import { motion } from "framer-motion";
import { Bot } from "lucide-react";

const dotVariants = {
  animate: {
    y: [0, -6, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex justify-start"
    >
      <div className="flex max-w-xl gap-4">
        {/* Avatar */}
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600">
          <Bot className="text-white" size={22} />
        </div>

        {/* Bubble */}
        <div className="rounded-3xl border border-slate-800 bg-slate-950 px-6 py-5">
          <div className="mb-3 font-semibold text-white">
            ForgeAI
          </div>

          <div className="flex items-center gap-2">

            <motion.div
              variants={dotVariants}
              animate="animate"
              className="h-3 w-3 rounded-full bg-blue-400"
            />

            <motion.div
              variants={dotVariants}
              animate="animate"
              transition={{
                delay: 0.2,
                duration: 0.6,
                repeat: Infinity,
              }}
              className="h-3 w-3 rounded-full bg-blue-400"
            />

            <motion.div
              variants={dotVariants}
              animate="animate"
              transition={{
                delay: 0.4,
                duration: 0.6,
                repeat: Infinity,
              }}
              className="h-3 w-3 rounded-full bg-blue-400"
            />

            <span className="ml-3 text-sm text-slate-400">
              ForgeAI is analysing your request...
            </span>

          </div>
        </div>
      </div>
    </motion.div>
  );
}
