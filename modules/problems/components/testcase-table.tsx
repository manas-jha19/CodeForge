"use client";

import { cn } from "@/lib/utils";
import { CheckCircle2, Clock, Cpu, XCircle } from "lucide-react";
import React, { useState } from "react";

function TestCaseTable({ testCases = [] }: any) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!testCases || testCases.length === 0) {
    return null;
  }

  const current = testCases[activeIndex] ?? testCases[0];

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        {testCases.map((tc: any, index: number) => (
          <button
            key={tc.id ?? index}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors",
              activeIndex === index
                ? "bg-zinc-200/80 text-zinc-950 dark:bg-zinc-800 dark:text-white"
                : "text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/50",
            )}
          >
            {tc.passed ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <XCircle className="h-3.5 w-3.5 text-rose-500" />
            )}
            <span>Case {tc.testCases ?? index + 1}</span>
          </button>
        ))}
      </div>

      {(current.stderr || current.compileOutput) && (
        <div className="space-y-2">
          {current.compileOutput && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                Compilation Error
              </p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-rose-500/20 bg-rose-500/10 p-3 font-mono text-xs text-rose-600 dark:text-rose-300">
                {current.compileOutput}
              </pre>
            </div>
          )}

          {current.stderr && (
            <div className="space-y-1">
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                Runtime Error
              </p>
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-rose-500/20 bg-rose-500/10 p-3 font-mono text-xs text-rose-600 dark:text-rose-300">
                {current.stderr}
              </pre>
            </div>
          )}
        </div>
      )}

      <div className="space-y-3">
        <div className="space-y-1">
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Input
          </p>
          <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-[#0d0f14]">
            {current.input ?? "No input"}
          </pre>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Actual Output
            </p>
            <pre
              className={cn(
                "overflow-x-auto whitespace-pre-wrap rounded-lg border px-3 py-2 font-mono text-xs",
                current.passed
                  ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300"
                  : "border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-300",
              )}
            >
              {current.stdout ?? "No output"}
            </pre>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Expected Output
            </p>
            <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-zinc-200/80 bg-zinc-50 px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-[#0d0f14]">
              {current.expected ?? "No expected output"}
            </pre>
          </div>
        </div>
      </div>

      {(current.time || current.memory) && (
        <div className="flex items-center gap-4 pt-1 font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400">
          {current.time && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {current.time}
            </span>
          )}
          {current.memory && (
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5" />
              {current.memory}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default TestCaseTable;
