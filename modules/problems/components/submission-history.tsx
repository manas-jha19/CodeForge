import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  XCircle,
  Clock,
  Cpu,
  Code2,
  History,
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
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="rounded-full bg-muted p-4 mb-4">
          <History className="h-8 w-8 text-muted-foreground" />
        </div>

        <h3 className="text-lg font-semibold">No Submissions Yet</h3>

        <p className="text-sm text-muted-foreground mt-2 max-w-sm">
          You haven't submitted any solutions for this problem yet. Submit your
          first solution to see your history here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Submission History</h3>

        <Badge variant="secondary">{submissions.length} Submissions</Badge>
      </div>

      <div className="space-y-3">
        {submissions.map((submission) => {
          const averageMemory = getAverage(submission.memory);
          const averageTime = getAverage(submission.time);
          const isAccepted = submission.status === "Accepted";

          return (
            <Card
              key={submission.id}
              className="transition-colors hover:bg-muted/40"
            >
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* Status and Date */}
                  <div className="flex items-start gap-3">
                    {isAccepted ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
                    )}

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold">
                          {submission.status}
                        </span>

                        <Badge
                          className={
                            isAccepted
                              ? "bg-green-500/10 text-green-500 hover:bg-green-500/20"
                              : ""
                          }
                          variant={isAccepted ? "outline" : "destructive"}
                        >
                          {isAccepted ? "Accepted" : "Failed"}
                        </Badge>
                      </div>

                      <p className="text-xs text-muted-foreground">
                        {new Date(submission.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Execution Details */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Code2 className="h-4 w-4" />
                      <span>{submission.language}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      <span>
                        {averageTime !== null
                          ? `${averageTime.toFixed(3)} s`
                          : "N/A"}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Cpu className="h-4 w-4" />
                      <span>
                        {averageMemory !== null
                          ? `${averageMemory.toFixed(2)} KB`
                          : "N/A"}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default SubmissionHistory;
