import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2, XCircle, Clock, Cpu } from "lucide-react";
import React from "react";

function TestCaseTable({ testCases }: any) {
  if (!testCases || testCases.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Test Case Results</CardTitle>
        <CardDescription>
          Detailed results of each test case execution
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {testCases.map((testCase: any) => (
            <div key={testCase.id} className="border rounded-lg p-4 space-y-3">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Test Case {testCase.testCases}</h3>

                {testCase.passed ? (
                  <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Passed
                  </Badge>
                ) : (
                  <Badge variant="destructive">
                    <XCircle className="h-3 w-3 mr-1" />
                    Failed
                  </Badge>
                )}
              </div>

              {/* Input */}
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  Input
                </p>
                <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto whitespace-pre-wrap">
                  {testCase.input ?? "No input"}
                </pre>
              </div>

              {/* Expected Output */}
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  Expected Output
                </p>
                <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto whitespace-pre-wrap">
                  {testCase.expected ?? "No expected output"}
                </pre>
              </div>

              {/* Actual Output */}
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">
                  Actual Output
                </p>
                <pre className="bg-muted p-3 rounded-md text-sm overflow-x-auto whitespace-pre-wrap">
                  {testCase.stdout ?? "No output"}
                </pre>
              </div>

              {/* Error */}
              {(testCase.stderr || testCase.compileOutput) && (
                <div className="space-y-2">
                  {testCase.stderr && (
                    <div>
                      <p className="text-sm font-medium text-destructive mb-1">
                        Runtime Error
                      </p>
                      <pre className="bg-destructive/10 text-destructive p-3 rounded-md text-sm overflow-x-auto whitespace-pre-wrap">
                        {testCase.stderr}
                      </pre>
                    </div>
                  )}

                  {testCase.compileOutput && (
                    <div>
                      <p className="text-sm font-medium text-destructive mb-1">
                        Compilation Error
                      </p>
                      <pre className="bg-destructive/10 text-destructive p-3 rounded-md text-sm overflow-x-auto whitespace-pre-wrap">
                        {testCase.compileOutput}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {/* Execution Details */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {testCase.time && (
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {testCase.time}
                  </div>
                )}

                {testCase.memory && (
                  <div className="flex items-center gap-1">
                    <Cpu className="h-4 w-4" />
                    {testCase.memory}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default TestCaseTable;
