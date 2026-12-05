"use client";
import { useEffect, useState } from "react";

export function useEditor(problem: any, initialLanugauge = "JAVASCRIPT") {
  const [selectedLanguage, setSelectLanguage] = useState(initialLanugauge);
  const [code, setCode] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [executionResponse, setExecutionResponse] = useState(null);

  useEffect(() => {
    if (problem?.codeSnippets?.[selectedLanguage]) {
      setCode(problem?.codeSnippets?.[selectedLanguage] ?? "");
    }
  }, [selectedLanguage, problem]);

  const handleRun = () => {};

  const handleSubmit = () => {};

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
