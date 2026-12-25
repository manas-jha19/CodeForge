import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, Clock, Code, CpuIcon, XCircle } from "lucide-react";
import React from "react";

const SubmissionDetails = ({ submission }: any) => {
  const isSuccess = submission.status === "Accepted";
  const parseMetric = (value: string | null, stripSuffix = ""): number => {
    if (!value) return 0;
    try {
      const values = JSON.parse(value) as unknown[];
      const numbers = values
        .map((item) =>
          Number.parseFloat(
            typeof item === "string" ? item.replace(stripSuffix, "") : String(item),
          ),
        )
        .filter(Number.isFinite);
      return numbers.length
        ? numbers.reduce((total, number) => total + number, 0) / numbers.length
        : 0;
    } catch {
      return 0;
    }
  };
  const averageMemory = parseMetric(submission.memory);
  const averageTime = parseMetric(submission.time, " s");
  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Submission Details</CardTitle>
          {isSuccess ? (
            <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">
              <CheckCircle2 className="mr-1 h-3 w-3" />
              Success
            </Badge>
          ) : (
            <Badge className="bg-red-500/10 text-red-500 hover:bg-red-500/20">
              <XCircle className="mr-1 h-3 w-3" />
              Failed
            </Badge>
          )}
        </div>
        <CardDescription>
          Submitted at {new Date(submission.createdAt).toLocaleString()}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-2">
            <Code className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Language</p>
              <p className="text-sm text-muted-foreground">
                {submission.language}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CpuIcon className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Memory (avg)</p>
              <p className="text-sm text-muted-foreground">
                {averageMemory.toFixed(2)} KB
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Time (avg)</p>
              <p className="text-sm text-muted-foreground">
                {averageTime.toFixed(3)} s
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SubmissionDetails;
