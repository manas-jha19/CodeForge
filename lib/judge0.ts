import axios from "axios";

const JUDGE0_BASE_URL = "https://api.onlinecompiler.io/api/judge0";
function getHeaders(): Record<string, string> {
  const api_key = process.env.ONLINECOMPILER_API_KEY;

  if (!api_key) {
    throw new Error("ONLINECOMPILER_API_KEY is missing");
  }
  return {
    "X-Auth-Token": api_key,
    "Content-Type": "application/json",
  };
}

export function getJudge0LanguageId(language: string) {
  const languageMap: Record<string, number> = {
    PYTHON: 71,
    JAVASCRIPT: 102,
    JAVA: 62,
  };

  const languageStore = languageMap[language.toUpperCase()];

  if (!languageStore) {
    throw new Error(`Unsupported lanugage = ${language}`);
  }
  return languageStore;
}

export function getLanguageName(languageId: number) {
  const LANGUAGE_NAMES = {
    74: "TypeScript",
    102: "JavaScript",
    63: "JavaScript",
    71: "Python",
    62: "Java",
  };

  return LANGUAGE_NAMES[languageId as keyof typeof LANGUAGE_NAMES] || "unknown";
}

export async function submitBatch(submissions: any[]) {
  const { data } = await axios.post(
    `${JUDGE0_BASE_URL}/submissions/batch`,
    {
      submissions,
    },
    {
      params: {
        base64_encoded: "false",
      },
      headers: getHeaders(),
      timeout: 30000,
    },
  );

  return data;
}

export async function pollBatchResults(tokens: string[]) {
  if (tokens.length === 0) {
    return [];
  }

  const maxAttempts = 90;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const { data } = await axios.get(`${JUDGE0_BASE_URL}/submissions/batch`, {
      params: {
        tokens: tokens.join(","),
        base64_encoded: "false",
        fields: "*",
      },
      headers: getHeaders(),
      timeout: 15000,
    });

    const results = data.submissions;

    if (!Array.isArray(results)) {
      throw new Error("Invalid response from OnlineCompiler API");
    }

    const isAllDone = results.every(
      (result: any) =>
        result.status && result.status.id !== 1 && result.status.id !== 2,
    );

    if (isAllDone) {
      return results;
    }

    await sleep(1000);
  }

  throw new Error("Code execution timed out");
}

export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));
