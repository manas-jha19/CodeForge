import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  LoaderCircle,
  XCircle,
} from "lucide-react";

const formatMetric = (value: any) => {
  if (value == null) return "—";

  if (Array.isArray(value)) {
    return value[0] ?? "—";
  }

  if (typeof value === "string" && value.startsWith("[")) {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return String(parsed[0]);
      }
    } catch {
      return value;
    }
  }

  return String(value);
};

const SubmissionItem = ({ submission }: { submission: any }) => {
  const status = String(submission.status).toUpperCase();
  const isAccepted = status === "ACCEPTED";
  const isPending = ["PENDING", "PROCESSING", "RUNNING"].includes(status);

  const badgeStyle = isAccepted
    ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
    : isPending
      ? "border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-400"
      : "border-rose-500/25 bg-rose-500/10 text-rose-700 dark:text-rose-400";

  return (
    <div className="flex flex-col justify-between gap-2.5 rounded-lg border border-zinc-200/80 bg-white px-3.5 py-3 dark:border-zinc-800/80 dark:bg-[#0c0f17] sm:flex-row sm:items-center">
      <div className="flex min-w-0 items-center gap-2.5">
        {isAccepted ? (
          <CheckCircle2 className="size-4 shrink-0 text-emerald-500" />
        ) : isPending ? (
          <LoaderCircle className="size-4 shrink-0 animate-spin text-amber-500" />
        ) : (
          <XCircle className="size-4 shrink-0 text-rose-500" />
        )}

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={`rounded-md px-2 py-0 text-[10px] font-medium ${badgeStyle}`}
            >
              {status.replaceAll("_", " ")}
            </Badge>
            <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
              #{String(submission.id).slice(-6)}
            </span>
          </div>

          <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
            {new Date(submission.createdAt).toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
        <span className="flex items-center gap-1 font-mono text-[11px]">
          <Code2 className="size-3.5" />
          {submission.language}
        </span>
        <span className="flex items-center gap-1 font-mono text-[11px]">
          <Clock className="size-3.5" />
          {formatMetric(submission.time)}
        </span>
        <span className="flex items-center gap-1 font-mono text-[11px]">
          <Cpu className="size-3.5" />
          {formatMetric(submission.memory)}
        </span>
      </div>
    </div>
  );
};

export default SubmissionItem;
