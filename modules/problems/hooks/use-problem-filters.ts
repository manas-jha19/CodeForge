import { useMemo, useState } from "react";

export function useProblemFilters(problems: any[] = []) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("ALL");
  const [selectedTag, setSelectedTag] = useState("ALL");

  //extract all unique tags from the problem
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    problems.forEach((p) => p.tags?.forEach((tag: string) => tagSet.add(tag)));
    return Array.from(tagSet);
  }, [problems]);

  const filteredProblems = useMemo(() => {
    return problems
      .filter((problem) =>
        problem.title.toLowerCase().includes(search.toLowerCase()),
      )
      .filter((problem) =>
        difficulty === "ALL" ? true : problem.difficulty === difficulty,
      )
      .filter((problem) =>
        selectedTag === "ALL" ? true : problem.tags?.includes(selectedTag),
      );
  }, [problems, search, difficulty, selectedTag]);

  return {
    search,
    selectedTag,
    difficulty,
    allTags,

    setDifficulty,
    setSearch,
    setSelectedTag,

    filteredProblems,
  };
}
