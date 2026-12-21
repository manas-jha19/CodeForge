"use client";

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code2, ChevronDown, History } from "lucide-react";
import SubmissionItem from "./submission-items";

const SubmissionHistory = ({ submissions }: { submissions: any[] }) => {
  const [expandedProblems, setExpandedProblems] = useState<string[]>([]);

  const groupedSubmissions = useMemo(() => {
    const groups = new Map<string, any>();

    submissions.forEach((submission) => {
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
  }, [submissions]);

  const toggleExpand = (problemId: string) => {
    setExpandedProblems((prev) =>
      prev.includes(problemId)
        ? prev.filter((id) => id !== problemId)
        : [...prev, problemId],
    );
  };

  return (
    <Card className="group rounded-2xl border border-border/50 bg-card/50 p-4 sm:p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:border-primary/20 hover:shadow-lg">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5 text-primary" />
              Submission History
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Track your coding attempts problem by problem
            </p>
          </div>

          <div className="rounded-xl bg-primary/10 p-3">
            <Code2 className="h-5 w-5 text-primary" />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {groupedSubmissions.length > 0 ? (
          <div className="space-y-5">
            {groupedSubmissions.map(([problemId, group]) => {
              const isExpanded = expandedProblems.includes(problemId);

              const visibleSubmissions = isExpanded
                ? group.submissions
                : group.submissions.slice(0, 2);

              return (
                <div
                  key={problemId}
                  className="rounded-xl border border-border/60 bg-background/50 p-4 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <a
                        href={`/problems/${problemId}`}
                        className="text-base font-semibold tracking-tight transition-colors hover:text-primary"
                      >
                        {group.problem?.title || "Unknown Problem"}
                      </a>

                      <p className="text-xs text-muted-foreground">
                        {group.submissions.length}{" "}
                        {group.submissions.length === 1
                          ? "Submission"
                          : "Submissions"}
                      </p>
                    </div>

                    <span className="text-xs font-medium text-muted-foreground">
                      Latest attempt:{" "}
                      {new Date(
                        group.submissions[0].createdAt,
                      ).toLocaleDateString("en-IN")}
                    </span>
                  </div>

                  <div className="space-y-3">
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
                      className="w-full gap-2rounded-xl text-xs font-semibold text-primary hover:bg-primary/5"
                      onClick={() => toggleExpand(problemId)}
                    >
                      {isExpanded ? "View Less" : "View More"}

                      <ChevronDown
                        className={`size-4 transition-transform duration-300 ${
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
          <div className="py-12 text-center space-y-3">
            <Code2 className="h-10 w-10 mx-auto text-muted-foreground" />

            <h3 className="font-semibold">No Submissions Yet</h3>

            <p className="text-sm text-muted-foreground">
              Start solving problems to build your coding history.
            </p>

            <Button
              variant="outline"
              onClick={() => window.location.assign("/problems")}
            >
              Explore Problems
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SubmissionHistory;
