"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown, Code2 } from "lucide-react";
import SubmissionItem from "./submission-items";

type FilterMode = "ALL" | "ACCEPTED" | "FAILED";

const SubmissionHistory = ({ submissions = [] }: { submissions: any[] }) => {
  const [expandedProblems, setExpandedProblems] = useState<string[]>([]);
  const [filter, setFilter] = useState<FilterMode>("ALL");

  const filteredSubmissions = useMemo(() => {
    if (filter === "ALL") return submissions;
    return submissions.filter((sub) => {
      const isAccepted = String(sub.status).toUpperCase() === "ACCEPTED";
      return filter === "ACCEPTED" ? isAccepted : !isAccepted;
    });
  }, [submissions, filter]);

  const groupedSubmissions = useMemo(() => {
    const groups = new Map<string, any>();

    filteredSubmissions.forEach((submission) => {
      const problemId = submission.problemId;
      if (!groups.has(problemId)) {
        groups.set(problemId, {
          problem: submission.problem,
          submissions: [],
        });
      }
      groups.get(problemId).submissions.push(submission);
    });

    return Array.from(groups.entries()).sort(
      (a, b) =>
        new Date(b[1].submissions[0].createdAt).getTime() -
        new Date(a[1].submissions[0].createdAt).getTime(),
    );
  }, [filteredSubmissions]);

  const toggleExpand = (problemId: string) => {
    setExpandedProblems((prev) =>
      prev.includes(problemId)
        ? prev.filter((id) => id !== problemId)
        : [...prev, problemId],
    );
  };

  return (
    <section className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-[#0c0f17]">
      <div className="flex flex-col justify-between gap-3 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800/80 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Recent Submissions
          </h2>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            Grouped by problem
          </p>
        </div>

        <div className="inline-flex w-fit items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
          {(
            [
              { id: "ALL", label: "All" },
              { id: "ACCEPTED", label: "Accepted" },
              { id: "FAILED", label: "Attempted" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                filter === tab.id
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        {groupedSubmissions.length > 0 ? (
          <div className="space-y-4">
            {groupedSubmissions.map(([problemId, group]) => {
              const isExpanded = expandedProblems.includes(problemId);
              const visibleSubmissions = isExpanded
                ? group.submissions
                : group.submissions.slice(0, 2);

              return (
                <div
                  key={problemId}
                  className="space-y-3 rounded-lg border border-zinc-200 bg-zinc-50/50 p-4 dark:border-zinc-800/80 dark:bg-zinc-900/40"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <div>
                      <Link
                        href={`/problems/${problemId}`}
                        className="text-sm font-medium text-zinc-900 hover:text-blue-600 dark:text-zinc-100 dark:hover:text-blue-400"
                      >
                        {group.problem?.title || "Unknown Problem"}
                      </Link>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {group.submissions.length}{" "}
                        {group.submissions.length === 1
                          ? "submission"
                          : "submissions"}
                      </p>
                    </div>

                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {new Date(
                        group.submissions[0].createdAt,
                      ).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {visibleSubmissions.map((submission: any) => (
                      <SubmissionItem
                        key={submission.id}
                        submission={submission}
                      />
                    ))}
                  </div>

                  {group.submissions.length > 2 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-full gap-1.5 text-xs text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
                      onClick={() => toggleExpand(problemId)}
                    >
                      {isExpanded
                        ? "Show less"
                        : `Show all ${group.submissions.length}`}
                      <ChevronDown
                        className={`size-3.5 transition-transform ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Code2 className="size-8 text-zinc-300 dark:text-zinc-700" />
            <h3 className="mt-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {filter === "ALL"
                ? "No submissions yet"
                : "No matching submissions"}
            </h3>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {filter === "ALL"
                ? "Solve a problem to see your submission history here."
                : "Try switching the filter above."}
            </p>
            {filter === "ALL" && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="mt-4 h-8 rounded-lg border-zinc-200 text-xs dark:border-zinc-800"
              >
                <Link href="/problems">Explore Problems</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default SubmissionHistory;
