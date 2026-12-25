"use client";

export function ExampleSection({ example, index }: any) {
  if (!example) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
        Example {index + 1}
      </h3>

      <div className="space-y-1.5 rounded-lg border border-zinc-200/80 bg-zinc-50/80 p-3.5 font-mono text-xs dark:border-zinc-800/80 dark:bg-[#0d0f14]">
        <div>
          <span className="font-medium text-zinc-500 dark:text-zinc-400">
            Input:{" "}
          </span>
          <span className="text-zinc-900 dark:text-zinc-100">
            {example?.input}
          </span>
        </div>

        <div>
          <span className="font-medium text-zinc-500 dark:text-zinc-400">
            Output:{" "}
          </span>
          <span className="text-zinc-900 dark:text-zinc-100">
            {example?.output}
          </span>
        </div>

        {example.explanation && (
          <div className="pt-1.5 font-sans text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              Explanation:{" "}
            </span>
            {example.explanation}
          </div>
        )}
      </div>
    </div>
  );
}
