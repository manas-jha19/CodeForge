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
