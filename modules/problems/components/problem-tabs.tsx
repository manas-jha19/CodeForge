"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, FileText, History, Lightbulb } from "lucide-react";
import React from "react";
import { ProblemDescription } from "./problem-description";
import SubmissionHistory from "./submission-history";

const tabTriggerClass =
  "h-full gap-1.5 rounded-none border-b-2 border-transparent px-2.5 text-xs font-medium text-zinc-500 shadow-none transition-colors hover:text-zinc-900 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-zinc-950 data-[state=active]:shadow-none dark:text-zinc-400 dark:hover:text-zinc-200 dark:data-[state=active]:border-cyan-400 dark:data-[state=active]:text-white";

export function Problemtabs({ problem, submissionHistory = [] }: any) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white dark:border-zinc-800/80 dark:bg-[#111319]">
      <Tabs defaultValue="description" className="flex h-full flex-col gap-0">
        <div className="flex h-10 shrink-0 items-center overflow-x-auto border-b border-zinc-200/80 bg-zinc-50/70 px-3 dark:border-zinc-800/80 dark:bg-[#0d0f14]">
          <TabsList className="h-full gap-1 bg-transparent p-0">
            <TabsTrigger value="description" className={tabTriggerClass}>
              <FileText className="h-3.5 w-3.5" />
              Description
            </TabsTrigger>

            <TabsTrigger value="editorial" className={tabTriggerClass}>
              <BookOpen className="h-3.5 w-3.5" />
              Editorial
            </TabsTrigger>

            <TabsTrigger value="hints" className={tabTriggerClass}>
              <Lightbulb className="h-3.5 w-3.5" />
              Hints
            </TabsTrigger>

            <TabsTrigger value="submissions" className={tabTriggerClass}>
              <History className="h-3.5 w-3.5" />
              Submissions
              {submissionHistory.length > 0 && (
                <span className="ml-0.5 rounded-full bg-zinc-200/80 px-1.5 font-mono text-[10px] tabular-nums text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {submissionHistory.length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent
          value="description"
          className="mt-0 flex-1 overflow-y-auto p-5 sm:p-6"
        >
          <ProblemDescription problem={problem} />
        </TabsContent>

        <TabsContent
          value="editorial"
          className="mt-0 flex-1 overflow-y-auto p-5 sm:p-6"
        >
          {problem?.editorial ? (
            <div className="whitespace-pre-wrap text-sm leading-7 text-zinc-700 dark:text-zinc-300">
              {problem.editorial}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-3 rounded-xl bg-zinc-100 p-3 text-zinc-500 dark:bg-zinc-800/70 dark:text-zinc-400">
                <BookOpen className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                Editorial not available yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
                Approach and time complexity notes will appear here once added.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent
          value="hints"
          className="mt-0 flex-1 overflow-y-auto p-5 sm:p-6"
        >
          {problem?.hints ? (
            <div className="whitespace-pre-wrap rounded-lg border border-zinc-200/80 bg-zinc-50 p-4 text-sm leading-7 text-zinc-700 dark:border-zinc-800 dark:bg-[#0d0f14] dark:text-zinc-300">
              {problem.hints}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-3 rounded-xl bg-zinc-100 p-3 text-zinc-500 dark:bg-zinc-800/70 dark:text-zinc-400">
                <Lightbulb className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                No hints available
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
                Try working through smaller test inputs first.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent
          value="submissions"
          className="mt-0 flex-1 overflow-y-auto p-5 sm:p-6"
        >
          <SubmissionHistory submissions={submissionHistory} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
