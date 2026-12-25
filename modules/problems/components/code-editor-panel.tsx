"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Editor, type Monaco } from "@monaco-editor/react";
import { Code2 } from "lucide-react";
import { useTheme } from "next-themes";
import React from "react";
import {
  EDITOR_OPTIONS,
  getEditorLanguage,
  LANGUAGE_OPTION,
} from "../constant";

function CodeEditorPanel({
  code,
  onCodeChange,
  onLanguageChange,
  selectedLanguage,
}: any) {
  const { resolvedTheme } = useTheme();

  const handleBeforeMount = (monaco: Monaco) => {
    monaco.editor.defineTheme("codeforge-matte", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#111319",
        "editor.lineHighlightBackground": "#ffffff07",
        "editorLineNumber.foreground": "#52525b",
        "editorLineNumber.activeForeground": "#a1a1aa",
      },
    });
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white dark:border-zinc-800/80 dark:bg-[#111319]">
      <div className="flex h-10 shrink-0 items-center justify-between border-b border-zinc-200/80 bg-zinc-50/70 px-3.5 dark:border-zinc-800/80 dark:bg-[#0d0f14]">
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-200">
          <Code2 className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
          <span>Code</span>
        </div>

        <Select value={selectedLanguage} onValueChange={onLanguageChange}>
          <SelectTrigger className="h-7 w-32 rounded-md border-zinc-200 bg-white text-xs font-medium dark:border-zinc-700/80 dark:bg-zinc-900">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {LANGUAGE_OPTION.map((language) => (
              <SelectItem
                value={language.value}
                key={language.value}
                className="text-xs"
              >
                {language.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="min-h-85 flex-1 lg:min-h-0">
        <Editor
          height="100%"
          language={getEditorLanguage(selectedLanguage)}
          value={code}
          onChange={(value: string | undefined) => onCodeChange(value || "")}
          beforeMount={handleBeforeMount}
          theme={resolvedTheme === "dark" ? "codeforge-matte" : "light"}
          options={{
            ...EDITOR_OPTIONS,
            automaticLayout: true,
            fontFamily: "var(--font-jetbrains-mono), monospace",
            padding: { top: 14, bottom: 14 },
          }}
        />
      </div>
    </div>
  );
}

export default CodeEditorPanel;
