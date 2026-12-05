import type { EditorProps } from "@monaco-editor/react";

export const DIFFICULTIES = ["EASY", "MEDIUM", "HARD"];
export const ITEMS_PER_PAGE = 4;

export const DEFAULT_FILTERS = {
  search: "",
  difficulty: "ALL",
  tag: "ALL",
};

export const DIFFICULTY_COLORS = {
  EASY: "bg-green-100 text-green-800 hover:bg-green-200",
  MEDIUM: "bg-yellow-100 text-yellow-800 hover:bg-green-200",
  HARD: "bg-red-100 text-red-800 hover:bg-red-200",
};

export const getDifficultyColor = (
  difficulty: keyof typeof DIFFICULTY_COLORS,
) => {
  return DIFFICULTY_COLORS[difficulty] || "";
};

export const LANGUAGE_OPTION = [
  { value: "JAVASCRIPT", label: "javascript" },
  { value: "JAVA", label: "java" },
  { value: "PYTHON", label: "python" },
];

export const getEditorLanguage = (language: string) => {
  return language.toLowerCase();
};

export const EDITOR_OPTIONS = {
  minimap: { enabled: false },
  fontSize: 16,
  lineNumbers: "on",
  roundedSelection: false,
  scrollBeyondLastLine: false,
  automaticLayout: true,
  tabSize: 2,
  wordWrap: "on",
  fontFamily: "Consolas, 'Courier New', monospace",
  insertSpaces: true,
  detectIndentation: false,
  autoIndent: "full",
} satisfies NonNullable<EditorProps["options"]>;
