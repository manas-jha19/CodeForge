"use client";

import { Spinner } from "@/components/ui/spinner";
import { useEditor } from "@/hooks/use-editor";
import CodeEditorPanel from "@/modules/problems/components/code-editor-panel";
import { ExecutionResults } from "@/modules/problems/components/execution-results";
import { ProblemDescription } from "@/modules/problems/components/problem-description";
import { ProblemHeader } from "@/modules/problems/components/problem-header";
import { Problemtabs } from "@/modules/problems/components/problem-tabs";
import TestCasesPanel from "@/modules/problems/components/testcases-panel";
import { useProblem } from "@/modules/problems/hooks/use-problem";
import useSubmissionHistory from "@/modules/problems/hooks/use-submission-history";
import { useParams } from "next/navigation";
import React from "react";

const ProblemSolvePage = () => {
  const params = useParams<{ id: string }>();
  const { problem, isLoading } = useProblem(params.id);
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

  if (isLoading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        <ProblemHeader problem={problem} />
        <div className="grid lg:grid-cols-2 gap-6">
          {/* left panel */}
          <div className="space-y-6">
            <ProblemDescription
              problem={problem}
              selectedLanguage="JAVASCRIPT"
            />
            <Problemtabs
              problem={problem}
              submissionHistory={submissionHistory}
            />
          </div>
          {/*Right Panel */}
          <div className="space-y-6">
            <CodeEditorPanel
              code={code}
              onCodeChange={setCode}
              selectedLanguage={selectedLanguage}
              onLanguageChange={setSelectLanguage}
              onRun={handleRun}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              isRunning={isRunning}
            />
            <TestCasesPanel testCases={problem?.testCases ?? []} />

            <ExecutionResults executionResponse={executionResponse} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProblemSolvePage;
