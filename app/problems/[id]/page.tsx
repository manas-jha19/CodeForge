"use client";

import LoadingSpinner from "@/components/loading-spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEditor } from "@/hooks/use-editor";
import type { ProblemTestCase } from "@/lib/types";
import CodeEditorPanel from "@/modules/problems/components/code-editor-panel";
import { ExecutionResults } from "@/modules/problems/components/execution-results";
import { ProblemHeader } from "@/modules/problems/components/problem-header";
import { Problemtabs } from "@/modules/problems/components/problem-tabs";
import TestCasesPanel from "@/modules/problems/components/testcases-panel";
import { useProblem } from "@/modules/problems/hooks/use-problem";
import useSubmissionHistory from "@/modules/problems/hooks/use-submission-history";
import { CheckSquare, Terminal } from "lucide-react";
import { useParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";

const WorkspaceLoader = () => (
  <div className="bg-white dark:bg-[#090a0f]">
    <LoadingSpinner process="editor" variant="fullscreen" />
  </div>
);

const ProblemSolveContent = () => {
  const params = useParams<{ id: string }>();
  const { problem, isLoading } = useProblem(params.id);
  const testCases =
    (problem?.testCases as unknown as ProblemTestCase[] | undefined) ?? [];
  const { submissionHistory } = useSubmissionHistory(params.id);

  const {
    code,
    executionResponse,
    handleRun,
    handleSubmit,
    isRunning,
    isSubmitting,
    selectedLanguage,
    setCode,
    setSelectLanguage,
  } = useEditor(problem);

  const [consoleTab, setConsoleTab] = useState<"testcases" | "result">(
    "testcases",
  );

  useEffect(() => {
    if (isRunning || isSubmitting || executionResponse?.submission) {
      setConsoleTab("result");
    }
  }, [isRunning, isSubmitting, executionResponse]);

  if (isLoading) {
    return <WorkspaceLoader />;
  }

  if (!problem) {
    return (
      <div className="flex h-screen items-center justify-center bg-white text-sm text-zinc-500 dark:bg-[#090a0f] dark:text-zinc-400">
        Problem not found.
      </div>
    );
  }

  const hasResult = Boolean(executionResponse?.submission);

  return (
    <div className="flex min-h-screen flex-col bg-zinc-100/80 text-zinc-900 antialiased dark:bg-[#090a0f] dark:text-zinc-100 lg:h-screen lg:overflow-hidden">
      <ProblemHeader
        problem={problem}
        onRun={handleRun}
        onSubmit={handleSubmit}
        isRunning={isRunning}
        isSubmitting={isSubmitting}
      />

      {/* Split IDE Workspace */}
      <div className="grid flex-1 grid-cols-1 gap-2.5 p-2.5 lg:min-h-0 lg:grid-cols-2">
        {/* Left: Description, Editorial, Hints & Submissions */}
        <div className="flex min-h-130 flex-col lg:min-h-0">
          <Problemtabs
            problem={problem}
            submissionHistory={submissionHistory}
          />
        </div>

        {/* Right: Code Editor + Bottom Console */}
        <div className="flex flex-col gap-2.5 lg:min-h-0">
          <div className="flex min-h-95 flex-1 flex-col lg:min-h-0">
            <CodeEditorPanel
              code={code}
              onCodeChange={setCode}
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectLanguage}
            />
          </div>

          <div className="flex h-71.25 shrink-0 flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white dark:border-zinc-800/80 dark:bg-[#111319] lg:h-[38%] lg:min-h-57.5">
            <Tabs
              value={consoleTab}
              onValueChange={(val) =>
                setConsoleTab(val as "testcases" | "result")
              }
              className="flex h-full flex-col gap-0"
            >
              <div className="flex h-10 shrink-0 items-center justify-between border-b border-zinc-200/80 bg-zinc-50/70 px-3 dark:border-zinc-800/80 dark:bg-[#0d0f14]">
                <TabsList className="h-full gap-1 bg-transparent p-0">
                  <TabsTrigger
                    value="testcases"
                    className="h-full gap-1.5 rounded-none border-b-2 border-transparent px-2.5 text-xs font-medium text-zinc-500 shadow-none transition-colors hover:text-zinc-900 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-zinc-950 data-[state=active]:shadow-none dark:text-zinc-400 dark:hover:text-zinc-200 dark:data-[state=active]:border-cyan-400 dark:data-[state=active]:text-white"
                  >
                    <CheckSquare className="h-3.5 w-3.5 text-emerald-500" />
                    Test Cases
                  </TabsTrigger>

                  <TabsTrigger
                    value="result"
                    className="h-full gap-1.5 rounded-none border-b-2 border-transparent px-2.5 text-xs font-medium text-zinc-500 shadow-none transition-colors hover:text-zinc-900 data-[state=active]:border-blue-600 data-[state=active]:bg-transparent data-[state=active]:text-zinc-950 data-[state=active]:shadow-none dark:text-zinc-400 dark:hover:text-zinc-200 dark:data-[state=active]:border-cyan-400 dark:data-[state=active]:text-white"
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    Test Result
                    {hasResult && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    )}
                  </TabsTrigger>
                </TabsList>

                <span className="hidden font-mono text-[11px] text-zinc-400 dark:text-zinc-500 sm:inline">
                  Judge0
                </span>
              </div>

              <TabsContent
                value="testcases"
                className="mt-0 flex-1 overflow-y-auto p-4"
              >
                <TestCasesPanel testCases={testCases} />
              </TabsContent>

              <TabsContent
                value="result"
                className="mt-0 flex-1 overflow-y-auto p-4"
              >
                <ExecutionResults
                  executionResponse={executionResponse}
                  isRunning={isRunning}
                  isSubmitting={isSubmitting}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function ProblemSolvePage() {
  return (
    <Suspense fallback={<WorkspaceLoader />}>
      <ProblemSolveContent />
    </Suspense>
  );
}
