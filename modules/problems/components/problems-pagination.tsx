"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProblemsPaginationProps {
  currentPage: number;
  totalPages: number;
  displayRange: {
    start: number;
    end: number;
    total: number;
  };
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function ProblemsPagination({
  currentPage,
  totalPages,
  displayRange,
  canGoPrev,
  canGoNext,
  onPrevious,
  onNext,
}: ProblemsPaginationProps) {
  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-zinc-200/80 bg-zinc-50/60 px-5 py-3 dark:border-white/[0.07] dark:bg-white/[0.015] sm:flex-row">
      <p className="text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
        Showing{" "}
        <span className="font-semibold text-zinc-900 dark:text-zinc-200">
          {displayRange.start}–{displayRange.end}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-zinc-900 dark:text-zinc-200">
          {displayRange.total}
        </span>{" "}
        problems
      </p>

      <div className="flex items-center gap-3">
        <span className="font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
          Page {currentPage} / {totalPages}
        </span>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!canGoPrev}
            onClick={onPrevious}
            className="h-8 gap-1 rounded-xl border-zinc-200/90 bg-white/80 px-2.5 text-xs font-medium text-zinc-700 hover:border-blue-500/35 hover:bg-blue-50/50 disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-cyan-400/35 dark:hover:bg-white/[0.08]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={!canGoNext}
            onClick={onNext}
            className="h-8 gap-1 rounded-xl border-zinc-200/90 bg-white/80 px-2.5 text-xs font-medium text-zinc-700 hover:border-blue-500/35 hover:bg-blue-50/50 disabled:opacity-40 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-cyan-400/35 dark:hover:bg-white/[0.08]"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
