"use client";

import {
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  History,
  XCircle,
} from "lucide-react";

interface Submission {
  id: string;
  status: string;
  language: string;
  createdAt: Date | string;
  memory: string | null;
  time: string | null;
}

interface SubmissionHistoryProps {
  submissions: Submission[];
}

const getAverage = (value: string | null) => {
  if (!value) return null;
  try {
    const values: (string | null)[] = JSON.parse(value);
    const numbers = values
      .map((item) => Number.parseFloat(item ?? ""))
      .filter(Number.isFinite);
    if (numbers.length === 0) return null;
    return numbers.reduce((a, b) => a + b, 0) / numbers.length;
  } catch {
    return null;
  }
};

function SubmissionHistory({ submissions = [] }: SubmissionHistoryProps) {
  if (submissions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-3 rounded-xl bg-zinc-100 p-3 text-zinc-500 dark:bg-zinc-800/70 dark:text-zinc-400">
          <History className="h-5 w-5" />
        </div>
        <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          No submissions yet
        </h3>
        <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
          Submit your first solution to track verdicts, runtime, and memory
          here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          Submission History
        </h3>
        <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-xs tabular-nums text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
          {submissions.length} total
        </span>
      </div>

      <div className="divide-y divide-zinc-200/80 overflow-hidden rounded-lg border border-zinc-200/80 dark:divide-zinc-800 dark:border-zinc-800">
        {submissions.map((submission) => {
          const averageMemory = getAverage(submission.memory);
          const averageTime = getAverage(submission.time);
          const isAccepted = submission.status === "Accepted";

          return (
            <div
              key={submission.id}
              className="flex flex-col gap-2.5 p-3.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/40 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-2.5">
                {isAccepted ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                )}

                <div>
                  <span
                    className={
                      isAccepted
                        ? "text-sm font-medium text-emerald-600 dark:text-emerald-400"
                        : "text-sm font-medium text-rose-600 dark:text-rose-400"
                    }
                  >
                    {submission.status}
                  </span>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    {new Date(submission.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pl-6 font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 sm:pl-0">
                <span className="inline-flex items-center gap-1 rounded-md bg-zinc-100 px-2 py-0.5 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  <Code2 className="h-3 w-3" />
                  {submission.language}
                </span>

                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {averageTime !== null ? `${averageTime.toFixed(3)}s` : "N/A"}
                </span>

                <span className="inline-flex items-center gap-1">
                  <Cpu className="h-3 w-3" />
                  {averageMemory !== null
                    ? `${averageMemory.toFixed(1)} KB`
                    : "N/A"}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SubmissionHistory;
