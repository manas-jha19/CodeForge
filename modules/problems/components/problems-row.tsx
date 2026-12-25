"use client";

import React from "react";
import Link from "next/link";
import { TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  BookmarkPlus,
  CheckCircle2,
  Circle,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Problem {
  id: string;
  title: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  tags: string[];
  solvedBy?: string[];
}

interface ProblemRowProps {
  problem: Problem;
  rowNumber?: number;
  user?: {
    id?: string;
    role?: string;
  } | null;
  onDelete?: (problemId: string) => void;
  onSave?: (problemId: string) => void;
  onTagClick?: (tag: string) => void;
  activeTag?: string;
}

const difficultyMeta: Record<
  Problem["difficulty"],
  { pill: string; dot: string; label: string }
> = {
  EASY: {
    label: "Easy",
    dot: "bg-emerald-500",
    pill: "border-emerald-500/25 bg-emerald-500/[0.09] text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-500/[0.12] dark:text-emerald-300",
  },
  MEDIUM: {
    label: "Medium",
    dot: "bg-amber-500",
    pill: "border-amber-500/25 bg-amber-500/[0.09] text-amber-700 dark:border-amber-400/25 dark:bg-amber-500/[0.12] dark:text-amber-300",
  },
  HARD: {
    label: "Hard",
    dot: "bg-rose-500",
    pill: "border-rose-500/25 bg-rose-500/[0.09] text-rose-700 dark:border-rose-400/25 dark:bg-rose-500/[0.12] dark:text-rose-300",
  },
};

export function ProblemRow({
  problem,
  rowNumber,
  user,
  onDelete,
  onSave,
  onTagClick,
  activeTag,
}: ProblemRowProps) {
  const isSolved = (problem.solvedBy?.length ?? 0) > 0;
  const diff = difficultyMeta[problem.difficulty] ?? difficultyMeta.EASY;
  const visibleTags = (problem.tags ?? []).slice(0, 3);
  const extraTagCount = Math.max(0, (problem.tags?.length ?? 0) - 3);

  return (
    <TableRow className="group border-b border-zinc-200/70 transition-colors hover:bg-blue-500/[0.03] last:border-b-0 dark:border-white/[0.06] dark:hover:bg-white/[0.03]">
      {/* Solved Status */}
      <TableCell className="py-3.5 pl-5">
        <div className="flex items-center justify-center">
          {isSolved ? (
            <span
              title="Solved"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
            >
              <CheckCircle2 className="h-4 w-4" />
            </span>
          ) : (
            <Circle
              aria-label="Not solved"
              className="h-[17px] w-[17px] text-zinc-300 transition-colors group-hover:text-zinc-400 dark:text-zinc-700 dark:group-hover:text-zinc-500"
            />
          )}
        </div>
      </TableCell>

      {/* Index + Problem Title */}
      <TableCell className="py-3.5">
        <Link
          href={`/problems/${problem.id}`}
          className="group/title inline-flex items-center gap-2.5"
        >
          {typeof rowNumber === "number" && (
            <span className="w-6 shrink-0 font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-600">
              {String(rowNumber).padStart(2, "0")}
            </span>
          )}
          <span className="text-[14px] font-medium text-zinc-900 transition-colors group-hover/title:text-blue-600 dark:text-zinc-100 dark:group-hover/title:text-cyan-300">
            {problem.title}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-blue-500 opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 dark:text-cyan-400" />
        </Link>
      </TableCell>

      {/* Compact Single-Line Topics (Max 3 + Overflow Pill) */}
      <TableCell className="py-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleTags.length > 0 ? (
            <>
              {visibleTags.map((tag) => {
                const isSelected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => onTagClick?.(tag)}
                    className={cn(
                      "inline-flex items-center rounded-lg border px-2 py-0.5 text-[11px] font-medium transition-colors",
                      isSelected
                        ? "border-blue-500/40 bg-blue-500/12 text-blue-700 dark:border-cyan-400/40 dark:bg-cyan-400/15 dark:text-cyan-200"
                        : "border-zinc-200/80 bg-zinc-100/75 text-zinc-600 hover:border-blue-500/30 hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-cyan-400/30 dark:hover:text-white",
                    )}
                  >
                    {tag}
                  </button>
                );
              })}
              {extraTagCount > 0 && (
                <span className="rounded-lg border border-zinc-200/70 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-zinc-400">
                  +{extraTagCount}
                </span>
              )}
            </>
          ) : (
            <span className="text-xs text-zinc-400 dark:text-zinc-600">—</span>
          )}
        </div>
      </TableCell>

      {/* Semantic Difficulty Pill */}
      <TableCell className="py-3.5">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide",
            diff.pill,
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", diff.dot)} />
          {diff.label}
        </span>
      </TableCell>

      {/* Right-Aligned Glass Actions */}
      <TableCell className="py-3.5 pr-5">
        <div className="flex items-center justify-end gap-1.5">
          {onSave && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onSave(problem.id)}
              className="h-8 gap-1.5 rounded-xl border-zinc-200/90 bg-white/80 px-2.5 text-xs font-medium text-zinc-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition-all hover:border-blue-500/40 hover:bg-blue-50/60 hover:text-blue-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/[0.08] dark:hover:text-cyan-200"
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              <span>Save</span>
            </Button>
          )}

          {user?.role === "ADMIN" && onDelete && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onDelete(problem.id)}
              title="Delete Problem"
              className="h-8 w-8 rounded-xl text-zinc-400 transition-colors hover:bg-rose-500/10 hover:text-rose-600 dark:text-zinc-500 dark:hover:bg-rose-500/15 dark:hover:text-rose-400"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
