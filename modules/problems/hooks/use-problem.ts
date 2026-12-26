import { getProblemById } from "@/modules/actions";
import type { Problem } from "@/generated/prisma/browser";
import { useEffect, useState } from "react";

export function useProblem(id: string) {
  const [problem, setProblem] = useState<Omit<
    Problem,
    "referenceSolutions" | "userId"
  > | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        setIsLoading(true);
        const problemData = await getProblemById(id);

        if (problemData.success) {
          setProblem(problemData.data ?? null);
        }
      } catch (error) {
        console.error("Error fetching problem", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProblem();
  }, [id]);

  return { problem, isLoading };
}
