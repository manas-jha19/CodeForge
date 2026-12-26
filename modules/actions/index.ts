"use server";
import { getCurrentUserData } from "../auth/actions";
import { prisma } from "@/lib/db";
import { getLanguageName, pollBatchResults, submitBatch } from "@/lib/judge0";
import { revalidatePath } from "next/cache";
import type { ProblemTestCase } from "@/lib/types";

export const getAllProblems = async () => {
  const user = await getCurrentUserData();

  try {
    const problems = await prisma.problem.findMany({
      select: {
        id: true,
        title: true,
        difficulty: true,
        tags: true,
        createdAt: true,
        solvedBy: {
          where: {
            userId: user?.id ?? "",
          },
          select: {
            id: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return {
      success: true,
      data: problems,
    };
  } catch (error) {
    console.error("Error fetching problems", error);
    return { success: false, error: "Failed to fetch problems" };
  }
};

export const getProblemById = async (id: string) => {
  try {
    const problem = await prisma.problem.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        description: true,
        difficulty: true,
        tags: true,
        example: true,
        constraints: true,
        hints: true,
        editorial: true,
        codeSnippets: true,
        testCases: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return {
      success: true,
      data: problem,
    };
  } catch (error) {
    console.error("Problem fetching error", error);
    return {
      success: false,
      error: "Failed to fetch problem",
    };
  }
};

export const deleteProblem = async (problemId: string) => {
  const user = await getCurrentUserData();

  if (!user || user.role !== "ADMIN") {
    return { success: false, error: "Unauthorized: Admin access required" };
  }

  try {
    await prisma.problem.delete({
      where: { id: problemId },
    });
    revalidatePath("/problems");
    revalidatePath("/profile");
    return { success: true };
  } catch (error) {
    console.error("Error deleting problem:", error);
    return { success: false, error: "Failed to delete problem" };
  }
};

export const executeCode = async (
  source_code: string,
  language_id: number,
  id: string,
) => {
  const user = await getCurrentUserData();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  if (
    !source_code ||
    typeof source_code !== "string" ||
    source_code.length > 50000
  ) {
    return { success: false, error: "Invalid source code" };
  }

  // Test cases hamesha database se fetch karo, client par trust mat karo
  const problem = await prisma.problem.findUnique({
    where: { id },
    select: { testCases: true },
  });

  const dbTestCases =
    (problem?.testCases as unknown as ProblemTestCase[]) ?? [];
  if (!Array.isArray(dbTestCases) || dbTestCases.length === 0) {
    return { success: false, error: "Problem test cases not found" };
  }

  const stdin = dbTestCases.map((tc) => tc.input);
  const expected_outputs = dbTestCases.map((tc) => tc.output);

  const submissions = stdin.map((input) => ({
    source_code,
    language_id,
    stdin: input,
    base64_encoded: false,
    wait: false,
  }));

  const submitResponse = await submitBatch(submissions);
  const tokens = submitResponse.map((res: any) => res.token);
  const results = await pollBatchResults(tokens);

  let allPassed = true;
  const detailedResults = results.map((result, i) => {
    const stdout = result.stdout?.trim() || null;
    const expected_output = expected_outputs[i]?.trim();
    const passed = stdout === expected_output;

    if (!passed) allPassed = false;
    return {
      testCase: i + 1,
      passed,
      stdout,
      expected: expected_output,
      stderr: result.stderr || null,
      compile_output: result.compile_output || null,
      status: result.status.description,
      memory: result.memory ? `${result.memory} KB` : undefined,
      time: result.time ? `${result.time} s` : undefined,
    };
  });

  const submission = await prisma.submission.create({
    data: {
      userId: user.id,
      problemId: id,
      sourceCode: source_code,
      language: getLanguageName(language_id),
      stdin: stdin.join("\n"),
      stdout: JSON.stringify(detailedResults.map((r) => r.stdout)),
      stderr: detailedResults.some((err) => err.stderr)
        ? JSON.stringify(detailedResults.map((err) => err.stderr))
        : null,
      compileOutput: detailedResults.some((r) => r.compile_output)
        ? JSON.stringify(detailedResults.map((r) => r.compile_output))
        : null,
      status: allPassed ? "Accepted" : "Wrong answer",
      memory: detailedResults.some((r) => r.memory)
        ? JSON.stringify(detailedResults.map((r) => r.memory))
        : null,
      time: detailedResults.some((r) => r.time)
        ? JSON.stringify(detailedResults.map((r) => r.time))
        : null,
    },
  });

  if (allPassed) {
    await prisma.problemSolved.upsert({
      where: {
        userId_problemId: { userId: user.id, problemId: id },
      },
      update: {},
      create: {
        userId: user.id,
        problemId: id,
      },
    });
  }

  const testCaseResults = detailedResults.map((result) => ({
    submissionId: submission.id,
    testCases: result.testCase,
    passed: result.passed,
    stdout: result.stdout,
    expected: result.expected,
    stderr: result.stderr,
    compileOutput: result.compile_output,
    status: result.status,
    memory: result.memory,
    time: result.time,
  }));
  await prisma.testCasesResult.createMany({ data: testCaseResults });

  const submissionWithTestCases = await prisma.submission.findUnique({
    where: { id: submission.id },
    include: {
      testCases: true,
    },
  });
  return {
    success: true,
    submission: submissionWithTestCases,
  };
};

export const getAllSubmissionByCurrentUserForProblem = async (
  problemId: string,
) => {
  const user = await getCurrentUserData();
  if (!user) {
    return { success: false, error: "Unauthorized", data: [] };
  }

  const submissions = await prisma.submission.findMany({
    where: {
      problemId,
      userId: user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return {
    success: true,
    data: submissions,
  };
};
