"use client";

import { Loader2, Terminal } from "lucide-react";
import SubmissionDetails from "./submission-details";
import TestCaseTable from "./testcase-table";

export function ExecutionResults({
  executionResponse,
  isRunning = false,
  isSubmitting = false,
}: any) {
  if (isRunning || isSubmitting) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 py-8 text-zinc-500 dark:text-zinc-400">
        <Loader2 className="h-5 w-5 animate-spin" />
        <p className="text-xs font-medium">
          {isSubmitting ? "Submitting solution..." : "Running test cases..."}
        </p>
      </div>
    );
  }

  if (!executionResponse?.submission) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 py-8 text-center text-zinc-500 dark:text-zinc-400">
        <Terminal className="h-5 w-5 opacity-60" />
        <p className="text-xs">You must run or submit your code first.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SubmissionDetails submission={executionResponse.submission} />
      <TestCaseTable testCases={executionResponse.submission.testCases} />
    </div>
  );
}
