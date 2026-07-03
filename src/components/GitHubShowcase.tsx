"use client";

import React, { useState } from "react";
import { BarChart2 } from "lucide-react";
import { Github } from "./BrandIcons";

// Helper to generate a simulated 53x7 grid of GitHub contributions
const generateContributions = () => {
  const weeks = 40; // show 40 weeks for responsive width
  const days = 7;
  const grid = [];

  for (let w = 0; w < weeks; w++) {
    const week = [];
    for (let d = 0; d < days; d++) {
      // Random activity level: 0 (none), 1 (light), 2 (medium), 3 (high), 4 (heavy)
      const rand = Math.random();
      let level = 0;
      if (rand > 0.85) level = 4;
      else if (rand > 0.65) level = 3;
      else if (rand > 0.45) level = 2;
      else if (rand > 0.2) level = 1;

      week.push(level);
    }
    grid.push(week);
  }
  return grid;
};

const contributionGrid = generateContributions();

export default function GitHubShowcase() {
  const [hoveredCell, setHoveredCell] = useState<{ week: number; day: number; count: number } | null>(null);

  const getCellColor = (level: number) => {
    switch (level) {
      case 0: return "bg-zinc-100 dark:bg-zinc-900 border-zinc-200/50 dark:border-zinc-800/50";
      case 1: return "bg-blue-200 dark:bg-blue-950/40 border-blue-300 dark:border-blue-900/40 text-blue-500";
      case 2: return "bg-blue-350 dark:bg-blue-800/40 border-blue-400 dark:border-blue-800/50 text-blue-400";
      case 3: return "bg-blue-500 dark:bg-blue-600/60 border-blue-500 dark:border-blue-700/60 text-blue-300";
      case 4: return "bg-blue-600 dark:bg-blue-500 border-blue-600 dark:border-blue-600 text-blue-100";
      default: return "bg-zinc-100 dark:bg-zinc-900";
    }
  };

  return (
    <section id="github" className="py-24 px-6 relative bg-background border-t border-card-border overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col mb-16">
          <span className="font-mono text-xs text-accent uppercase tracking-widest font-semibold">08 / Activity</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-2 font-sans">GitHub Contributions</h2>
          <div className="w-12 h-1 bg-accent rounded-full mt-4" />
        </div>

        {/* Outer Layout wrapper */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Left Panel: Contribution Grid Mockup (8 Columns) */}
          <div className="lg:col-span-8 flex flex-col gap-6 p-6 rounded-3xl glass-panel border border-card-border">
            <div className="flex items-center justify-between pb-4 border-b border-card-border">
              <div className="flex items-center gap-3">
                <Github size={18} className="text-accent" />
                <h3 className="font-semibold text-sm text-foreground">Dozy-2006 Contributions</h3>
              </div>
              <span className="font-mono text-[10px] text-text-muted">Yearly Commit Cycle</span>
            </div>

            {/* Grid Scrollable Wrapper */}
            <div className="overflow-x-auto py-2">
              <div className="flex gap-[3px] min-w-[500px] justify-between">
                {contributionGrid.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((level, dIdx) => {
                      const commits = level === 0 ? 0 : level * 2 + Math.floor(Math.random() * 2);
                      return (
                        <div
                          key={dIdx}
                          onMouseEnter={() => setHoveredCell({ week: wIdx, day: dIdx, count: commits })}
                          onMouseLeave={() => setHoveredCell(null)}
                          className={`w-3 h-3 rounded-[2px] border transition-all duration-150 cursor-pointer ${getCellColor(level)}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Grid Footer details */}
            <div className="flex items-center justify-between pt-2 text-[10px] text-text-muted">
              <div>
                {hoveredCell !== null ? (
                  <span className="font-mono text-accent font-semibold">{hoveredCell.count} commits on day {(hoveredCell.week * 7) + hoveredCell.day}</span>
                ) : (
                  <span>Hover over cells to view metrics</span>
                )}
              </div>
              <div className="flex items-center gap-1.5 font-mono">
                <span>Less</span>
                <div className="w-2.5 h-2.5 rounded-[2px] border bg-zinc-900 border-zinc-800" />
                <div className="w-2.5 h-2.5 rounded-[2px] border bg-blue-950/40 border-blue-900/40" />
                <div className="w-2.5 h-2.5 rounded-[2px] border bg-blue-800/40 border-blue-800/50" />
                <div className="w-2.5 h-2.5 rounded-[2px] border bg-blue-600/60 border-blue-700/60" />
                <div className="w-2.5 h-2.5 rounded-[2px] border bg-blue-500 border-blue-600" />
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Right Panel: Languages and Stats (4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Stats Card */}
            <div className="p-6 rounded-3xl glass-panel border border-card-border flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-center pb-4 border-b border-card-border">
                <span className="font-semibold text-sm flex items-center gap-2"><BarChart2 size={16} className="text-accent" /> Developer Statistics</span>
                <span className="w-2 h-2 rounded-full bg-blue-500" />
              </div>

              <div className="flex flex-col gap-4 my-4">
                {[
                  { label: "Total Repositories", val: "10" },
                  { label: "Star Index", val: "14 Stars" },
                  { label: "Commit Success Rate", val: "100%" },
                  { label: "Primary Editor", val: "VS Code" },
                ].map((s) => (
                  <div key={s.label} className="flex justify-between items-center text-xs">
                    <span className="text-text-muted">{s.label}</span>
                    <span className="font-mono font-bold text-foreground">{s.val}</span>
                  </div>
                ))}
              </div>

              <div className="text-[10px] text-text-muted bg-foreground/5 p-2.5 rounded-xl border border-card-border leading-relaxed font-mono">
                System status: API connected to github/Dozy-2006.
              </div>
            </div>

            {/* Language Distribution Card */}
            <div className="p-6 rounded-3xl glass-panel border border-card-border flex-1 flex flex-col justify-between">
              <span className="font-semibold text-sm flex items-center gap-2">Language Distribution</span>

              <div className="flex flex-col gap-3 my-4">
                {[
                  { lang: "Python", pct: 45, color: "bg-blue-500" },
                  { lang: "JavaScript", pct: 35, color: "bg-yellow-500" },
                  { lang: "SQL", pct: 15, color: "bg-purple-500" },
                  { lang: "Shell / HTML", pct: 5, color: "bg-zinc-500" },
                ].map((l) => (
                  <div key={l.lang} className="flex flex-col gap-1 text-[11px]">
                    <div className="flex justify-between font-mono text-text-muted">
                      <span>{l.lang}</span>
                      <span>{l.pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-foreground/5 rounded-full overflow-hidden">
                      <div className={`h-full ${l.color} rounded-full`} style={{ width: `${l.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
