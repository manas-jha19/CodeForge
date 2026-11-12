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
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t p-4">
      <PaginationInfo
        start={displayRange.start}
        end={displayRange.end}
        total={displayRange.total}
      />

      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">
          Page {currentPage} of {totalPages}
        </span>

        <PaginationControls
          canGoPrev={canGoPrev}
          canGoNext={canGoNext}
          onPrevious={onPrevious}
          onNext={onNext}
        />
      </div>
    </div>
  );
}

// Showing Problems Range
function PaginationInfo({
  start,
  end,
  total,
}: {
  start: number;
  end: number;
  total: number;
}) {
  return (
    <p className="text-sm text-muted-foreground">
      Showing{" "}
      <span className="font-medium text-foreground">
        {start}-{end}
      </span>{" "}
      of <span className="font-medium text-foreground">{total}</span> problems
    </p>
  );
}

// Previous and Next Buttons
function PaginationControls({
  canGoPrev,
  canGoNext,
  onPrevious,
  onNext,
}: {
  canGoPrev: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={!canGoPrev}
        onClick={onPrevious}
      >
        <ChevronLeft className="size-4 mr-1" />
        Previous
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={!canGoNext}
        onClick={onNext}
      >
        Next
        <ChevronRight className="size-4 ml-1" />
      </Button>
    </div>
  );
}
