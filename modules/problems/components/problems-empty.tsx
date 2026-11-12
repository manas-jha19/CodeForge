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
    <TableRow>
      <TableCell colSpan={colSpan} className="h-64">
        <EmptyState onReset={onReset} />
      </TableCell>
    </TableRow>
  );
}

// Empty State UI
function EmptyState({ onReset }: { onReset?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 text-center">
      <div className="rounded-full bg-muted p-4">
        <FileQuestion className="size-8 text-muted-foreground" />
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-semibold">No problems found</h3>

        <p className="text-sm text-muted-foreground">
          We couldn't find any problems matching your filters.
        </p>
      </div>

      {onReset && (
        <Button type="button" variant="outline" size="sm" onClick={onReset}>
          <RotateCcw className="mr-2 size-4" />
          Clear Filters
        </Button>
      )}
    </div>
  );
}
