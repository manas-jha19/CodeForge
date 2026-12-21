import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  CheckCircle2,
  XCircle,
  Clock,
  MemoryStick,
  Code2,
  LoaderCircle,
} from "lucide-react";

const formatMetric = (value: any) => {
  if (value == null) return "N/A";

  if (Array.isArray(value)) {
    return value.join(" · ");
  }

  return String(value);
};

const SubmissionItem = ({ submission }: { submission: any }) => {
  const status = String(submission.status).toUpperCase();

  const isAccepted = status === "ACCEPTED";

  const isPending = ["PENDING", "PROCESSING", "RUNNING"].includes(status);

  const statusColor = isAccepted
    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500"
    : isPending
      ? "border-amber-500/20 bg-amber-500/10 text-amber-500"
      : "border-rose-500/20 bg-rose-500/10 text-rose-500";

  return (
    <Card className="group relative overflow-hidden rounded-xl border-border/50 bg-card/50 p-4 shadow-sm transition-all duration-300 hover:border-primary/30 hover:bg-muted/40 hover:shadow-md">
      <div className="flex flex-col gap-4">
        {/* Submission Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`shrink-0 rounded-xl p-2.5 ${
                isAccepted
                  ? "bg-emerald-500/10 text-emerald-500"
                  : isPending
                    ? "bg-amber-500/10 text-amber-500"
                    : "bg-rose-500/10 text-rose-500"
              }`}
            >
              {isAccepted ? (
                <CheckCircle2 className="size-5" />
              ) : isPending ? (
                <LoaderCircle className="size-5 animate-spin" />
              ) : (
                <XCircle className="size-5" />
              )}
            </div>

            <div className="min-w-0 space-y-1">
              <p className="truncate text-sm font-semibold">
                Submission #{String(submission.id).slice(-6)}
              </p>

              <p className="text-xs text-muted-foreground">
                {new Date(submission.createdAt).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>
          </div>

          <Badge
            variant="outline"
            className={`shrink-0 text-[10px] font-semibold tracking-wide ${statusColor}`}
          >
            {status.replaceAll("_", " ")}
          </Badge>
        </div>

        {/* Execution Details */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border/50 pt-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Code2 className="size-3.5 text-primary" />
            <span className="font-medium">{submission.language}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="size-3.5 text-blue-500" />
            <span>{formatMetric(submission.time)}</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MemoryStick className="size-3.5 text-violet-500" />
            <span>{formatMetric(submission.memory)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SubmissionItem;
