"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle2, FolderPlus } from "lucide-react";
import React from "react";

interface DifficultyStat {
  total: number;
  solved: number;
}

interface ProblemsHeaderProps {
  onCreatePlaylist: () => void;
  stats: {
    total: number;
    solved: number;
    easy: DifficultyStat;
    medium: DifficultyStat;
    hard: DifficultyStat;
  };
  activeDifficulty: string;
  onSelectDifficulty: (difficulty: string) => void;
}

const ProblemsHeader = ({
  onCreatePlaylist,
  stats,
  activeDifficulty,
  onSelectDifficulty,
}: ProblemsHeaderProps) => {
  const completionPct =
    stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0;

  const tiers = [
    {
      key: "EASY",
      label: "Easy",
      data: stats.easy,
      dot: "bg-emerald-500",
      bar: "bg-emerald-500",
      glowLine: "via-emerald-500 dark:via-emerald-400",
    },
    {
      key: "MEDIUM",
      label: "Medium",
      data: stats.medium,
      dot: "bg-amber-500",
      bar: "bg-amber-500",
      glowLine: "via-amber-500 dark:via-amber-400",
    },
    {
      key: "HARD",
      label: "Hard",
      data: stats.hard,
      dot: "bg-rose-500",
      bar: "bg-rose-500",
      glowLine: "via-rose-500 dark:via-rose-400",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Clean Page Title Row */}
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-[28px]">
            Problems
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Practice DSA challenges, run test cases, and organize study
            playlists.
          </p>
        </div>

        <Button
          onClick={onCreatePlaylist}
          size="sm"
          className="h-9 gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-4 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_14px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_6px_18px_rgba(6,182,212,0.35)]"
        >
          <FolderPlus className="h-3.5 w-3.5" />
          <span>Create Playlist</span>
        </Button>
      </div>

      {/* Unified 4-Segment Progress Bar */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-200/85 bg-white/75 ring-1 ring-zinc-950/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_6px_22px_-10px_rgba(15,23,42,0.07)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/[0.1] dark:bg-[#070b14]/72 dark:ring-white/[0.02] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_-12px_rgba(0,0,0,0.6)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent dark:via-cyan-400/40"
        />

        <div className="grid grid-cols-2 divide-y divide-zinc-200/75 dark:divide-white/[0.07] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {/* Total Solved */}
          <div className="flex flex-col justify-between px-4 py-3.5">
            <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                Solved
              </span>
              <span className="font-mono text-[11px] tabular-nums">
                {completionPct}%
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-1 font-heading text-lg font-bold tabular-nums text-zinc-950 dark:text-white">
              <span>{stats.solved}</span>
              <span className="text-xs font-normal text-zinc-400 dark:text-zinc-500">
                / {stats.total}
              </span>
            </div>

            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/[0.07]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>

          {/* Easy / Medium / Hard */}
          {tiers.map((tier) => {
            const isSelected = activeDifficulty === tier.key;
            const pct =
              tier.data.total > 0
                ? Math.round((tier.data.solved / tier.data.total) * 100)
                : 0;

            return (
              <button
                key={tier.key}
                type="button"
                onClick={() => onSelectDifficulty(tier.key)}
                className={cn(
                  "relative flex flex-col justify-between px-4 py-3.5 text-left transition-colors duration-200",
                  isSelected
                    ? "bg-zinc-900/[0.04] dark:bg-white/[0.06]"
                    : "hover:bg-zinc-900/[0.025] dark:hover:bg-white/[0.03]",
                )}
              >
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300">
                    <span className={cn("h-2 w-2 rounded-full", tier.dot)} />
                    {tier.label}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-500">
                    {pct}%
                  </span>
                </div>

                <div className="mt-2 flex items-baseline gap-1 font-heading text-lg font-bold tabular-nums text-zinc-950 dark:text-white">
                  <span>{tier.data.solved}</span>
                  <span className="text-xs font-normal text-zinc-400 dark:text-zinc-500">
                    / {tier.data.total}
                  </span>
                </div>

                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/[0.07]">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      tier.bar,
                    )}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {isSelected && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-transparent to-transparent",
                      tier.glowLine,
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProblemsHeader;
