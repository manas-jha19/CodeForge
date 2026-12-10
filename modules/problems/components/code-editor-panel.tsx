import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Code, Send } from "lucide-react";
import { useTheme } from "next-themes";

import React from "react";
import { LANGUAGES } from "../schema";
import {
  EDITOR_OPTIONS,
  getEditorLanguage,
  LANGUAGE_OPTION,
} from "../constant";
import { Editor } from "@monaco-editor/react";
import { Button } from "@/components/ui/button";

function CodeEditorPanel({
  code,
  onCodeChange,
  onLanguageChange,
  onRun,
  onSubmit,
  isRunning,
  isSubmitting,
  selectedLanguage,
}: any) {
  const { theme } = useTheme();
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Code className="size-5" />
            Code Editor
          </CardTitle>
          <Select value={selectedLanguage} onValueChange={onLanguageChange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {LANGUAGE_OPTION.map((language) => (
                <SelectItem value={language.value} key={language.value}>
                  {language.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <Editor
            height={"27rem"}
            language={getEditorLanguage(selectedLanguage)}
            value={code}
            onChange={(value: string | undefined) => onCodeChange(value || "")}
            theme={theme === "dark" ? "vs-dark" : "light"}
            options={EDITOR_OPTIONS}
          />
        </div>
        <div className="flex gap-3 mt-4">
          <Button
            onClick={onRun}
            variant={"outline"}
            disabled={isRunning}
            className="flex items-center gap-2"
          >
            {isRunning ? "Running...." : "Run"}
          </Button>
          <Button
            onClick={onSubmit}
            value={onSubmit}
            disabled={isSubmitting}
            className="flex items-center gap-2"
          >
            <Send className="h-4 w-4" />
            {isSubmitting ? "Submitting...." : "Submit"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default CodeEditorPanel;
