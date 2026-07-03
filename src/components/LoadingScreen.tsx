"use client";

import React, { useState, useEffect } from "react";
import { Terminal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const loadingLines = [
  "Initializing premium port-engine...",
  "Loading Geist & Inter typography variables...",
  "Compiling tailwind.config.ts directives...",
  "Setting up dark mode theme parameters...",
  "Establishing secure API context loops...",
  "Fetching repository indices for Dozy-2006...",
  "Running Knapsack scheduler unit tests...",
  "Bootstrapping PharmOptima ML forecasting node...",
  "Building portfolio system layouts...",
  "Ready.",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (currentLineIndex < loadingLines.length) {
      const timer = setTimeout(
        () => setCurrentLineIndex((prev) => prev + 1),
        currentLineIndex === loadingLines.length - 1 ? 500 : Math.random() * 150 + 50
      );
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onComplete, 400); // Wait for fade exit animation
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0B0B0B] text-[#f3f4f6] font-mono text-xs flex flex-col items-center justify-center p-6 select-none"
        >
          <div className="w-full max-w-md p-6 rounded-2xl border border-zinc-800 bg-zinc-950/50 shadow-2xl flex flex-col gap-4">
            {/* Terminal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 text-zinc-500 text-[10px]">
              <span className="flex items-center gap-1.5 font-bold">
                <Terminal size={12} className="text-accent" />
                SYSTEM_BOOTSTRAP
              </span>
              <span>v24.18.0</span>
            </div>

            {/* Terminal Logs */}
            <div className="flex flex-col gap-1.5 h-40 overflow-y-auto pr-2 select-text selection:bg-accent/20">
              {loadingLines.slice(0, currentLineIndex + 1).map((line, idx) => {
                const isReady = line === "Ready.";
                return (
                  <div key={idx} className="flex gap-2">
                    <span className="text-zinc-600">$&gt;</span>
                    <span className={isReady ? "text-accent font-bold" : "text-zinc-300"}>
                      {line}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent transition-all duration-150 ease-out"
                style={{ width: `${(currentLineIndex / loadingLines.length) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
