"use client";

import { getJudge0LanguageId } from "@/lib/judge0";
import type { ExecutionResponse, ProblemTestCase } from "@/lib/types";
import { executeCode } from "@/modules/actions";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function useEditor(problem: any, initialLanguage = "JAVASCRIPT") {
  const [selectedLanguage, setSelectLanguage] = useState(initialLanguage);
  const [code, setCode] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [executionResponse, setExecutionResponse] =
    useState<ExecutionResponse | null>(null);

  useEffect(() => {
    if (problem?.codeSnippets?.[selectedLanguage]) {
      setCode(problem.codeSnippets[selectedLanguage] ?? "");
    }
  }, [selectedLanguage, problem]);

  const handleRun = () => {
    toast.info("Use Submit to run your code against all test cases.");
  };

  const handleSubmit = async () => {
    if (!problem) return;

    try {
      setIsSubmitting(true);
      const language_id = getJudge0LanguageId(selectedLanguage);
      const testCases = (problem.testCases as ProblemTestCase[]) ?? [];
      const stdin = testCases.map((tc) => tc.input);
      const expected_outputs = testCases.map((tc) => tc.output);

      const res = await executeCode(
        code,
        language_id,
        stdin,
        expected_outputs,
        problem.id,
      );

      setExecutionResponse(res as ExecutionResponse);

      if (res?.success) {
        toast.success("Code executed successfully!");
      } else {
        toast.error(res?.error || "Code execution failed.");
      }
    } catch (error) {
      console.error("Error executing code:", error);
      toast.error("Error executing code");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    selectedLanguage,
    setSelectLanguage,
    code,
    setCode,
    isRunning,
    isSubmitting,
    executionResponse,
    handleRun,
    handleSubmit,
  };
}
