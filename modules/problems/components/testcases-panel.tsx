"use client";

import { cn } from "@/lib/utils";
import React, { useState } from "react";

function TestCasesPanel({ testCases = [] }: any) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!testCases || testCases.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-xs text-zinc-500">
        No test cases available for this problem.
      </div>
    );
  }

  const currentCase = testCases[activeIndex] ?? testCases[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {testCases.map((_: any, index: number) => (
          <button
            key={index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={cn(
              "rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors",
              activeIndex === index
                ? "bg-zinc-200/80 text-zinc-950 dark:bg-zinc-800 dark:text-white"
                : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-200",
            )}
          >
            Case {index + 1}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Input
          </p>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-[#0d0f14] dark:text-zinc-100">
            {currentCase?.input}
          </pre>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Expected Output
          </p>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-[#0d0f14] dark:text-zinc-100">
            {currentCase?.output}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default TestCasesPanel;
