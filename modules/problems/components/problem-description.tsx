"use client";

import { cn } from "@/lib/utils";
import ConstraintsSection from "./problem-constraints-section";
import { ExampleSection } from "./problem-example-section";

const difficultyStyles: Record<string, string> = {
  EASY: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  MEDIUM:
    "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  HARD: "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:text-rose-400",
};

export function ProblemDescription({ problem }: any) {
  const examples = problem?.example ? Object.values(problem.example) : [];
  const tags: string[] = Array.isArray(problem?.tags) ? problem.tags : [];
  const diffKey = String(problem?.difficulty ?? "EASY").toUpperCase();
  const diffLabel = diffKey.charAt(0) + diffKey.slice(1).toLowerCase();

  return (
    <div className="space-y-6">
      <div className="space-y-3 border-b border-zinc-200/80 pb-5 dark:border-zinc-800/80">
        <h1 className="font-heading text-xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
          {problem?.title}
        </h1>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
              difficultyStyles[diffKey] ?? difficultyStyles.EASY,
            )}
          >
            {diffLabel}
          </span>

          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800/80 dark:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <p className="whitespace-pre-line text-sm leading-7 text-zinc-700 dark:text-zinc-300">
        {problem?.description}
      </p>

      {examples.length > 0 && (
        <div className="space-y-4">
          {examples.map((example: any, index: number) => (
            <ExampleSection key={index} example={example} index={index} />
          ))}
        </div>
      )}

      <ConstraintsSection constraints={problem?.constraints} />
    </div>
  );
}
