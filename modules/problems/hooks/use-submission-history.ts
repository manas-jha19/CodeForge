"use client";

import type { Submission } from "@/lib/types";
import { getAllSubmissionByCurrentUserForProblem } from "@/modules/actions";
import { useEffect, useState } from "react";

function useSubmissionHistory(id: string) {
  const [submissionHistory, setSubmissionHistory] = useState<Submission[]>([]);

  useEffect(() => {
    if (!id) return;

    const fetchSubmissionHistory = async () => {
      try {
        const response = await getAllSubmissionByCurrentUserForProblem(id);
        if (response.success && response.data) {
          setSubmissionHistory(response.data);
        }
      } catch (error) {
        console.error("Error fetching submission history:", error);
      }
    };

    fetchSubmissionHistory();
  }, [id]);

  return { submissionHistory };
}

export default useSubmissionHistory;
