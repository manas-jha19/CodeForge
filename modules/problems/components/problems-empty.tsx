"use client";

import React from "react";
import { TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileQuestion, RotateCcw } from "lucide-react";

interface ProblemEmptyProps {
  colSpan?: number;
  onReset?: () => void;
}

export function ProblemEmpty({ colSpan = 5, onReset }: ProblemEmptyProps) {
  return (
    <TableRow className="hover:bg-transparent">
      <TableCell colSpan={colSpan} className="h-60">
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-zinc-200/85 bg-zinc-100/80 text-zinc-500 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-400">
            <FileQuestion className="h-5 w-5" />
          </div>

          <div className="space-y-1">
            <h3 className="font-heading text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              No matching problems
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Try adjusting your search query, difficulty, or topic filter.
            </p>
          </div>

          {onReset && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onReset}
              className="mt-1 h-8 gap-1.5 rounded-xl border-zinc-200/90 px-3 text-xs font-medium hover:border-blue-500/40 dark:border-white/[0.12] dark:bg-white/[0.04] dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.08]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Filters
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}
