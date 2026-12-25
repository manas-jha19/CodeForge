import React from "react";

function ConstraintsSection({ constraints }: any) {
  if (!constraints) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
        Constraints
      </h3>

      <div className="rounded-lg border border-zinc-200/80 bg-zinc-50/80 p-3.5 dark:border-zinc-800/80 dark:bg-[#0d0f14]">
        <pre className="whitespace-pre-wrap font-mono text-xs leading-6 text-zinc-600 dark:text-zinc-300">
          {constraints}
        </pre>
      </div>
    </div>
  );
}

export default ConstraintsSection;
