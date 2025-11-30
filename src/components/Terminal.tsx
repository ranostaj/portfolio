import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, User, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function TerminalOutput({ history }) {
  return (
    <div className="space-y-4 mb-8">
      {history.map((entry, index) => {
        // Only animate entries after the first one (skip welcome message)
        const shouldAnimate = index > 0;
        
        return (
          <motion.div
            key={index}
            initial={shouldAnimate ? { opacity: 0, y: 10 } : { opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-2"
          >
            {/* User Input */}
            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-green-400 mt-1 shrink-0" />
              <div className="flex-1">
                <span className="text-green-400 font-mono">guest@portfolio:~$</span>
                <span className="text-gray-300 font-mono ml-2">{entry.input}</span>
              </div>
            </div>


            {/* System Output */}
            {entry.output && (
              <motion.div
                initial={shouldAnimate ? { opacity: 0 } : { opacity: 1 }}
                animate={{ opacity: 1 }}
                transition={{ delay: shouldAnimate ? 0.2 : 0 }}
                className="flex items-start gap-3 ml-7"
              >
                {entry.type === 'ai' && (
                  <Sparkles className="w-4 h-4 text-blue-400 mt-1 shrink-0" />
                )}
                {entry.type === 'command' && (
                  <Terminal className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                )}
                <div className="flex-1 text-gray-300 text-sm max-w-none prose-p:text-white  prose-strong:text-white prose prose-h2:text-green-400 prose-h3:text-green-200 prose-h2:text-2xl">
                  <ReactMarkdown>{entry.output}</ReactMarkdown>
                </div>
              </motion.div>
            )}

            {entry.loading && (
              <div className="flex items-center gap-2 ml-7 text-blue-400 font-mono text-sm">
                <div className="flex gap-1">
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                  >
                    .
                  </motion.span>
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                  >
                    .
                  </motion.span>
                  <motion.span
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                  >
                    .
                  </motion.span>
                </div>
                <span>AI is thinking</span>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}