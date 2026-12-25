// ==========================================
// Prisma Enums
// ==========================================

export type UserRole = "USER" | "ADMIN";

export type Difficulty = "EASY" | "MEDIUM" | "HARD";

export type SupportedLanguage = "JAVASCRIPT" | "PYTHON" | "JAVA";

// ==========================================
// JSON Sub-Structures (Problem JSON Fields)
// ==========================================

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string | null;
}

export type ProblemExamplesMap = Record<SupportedLanguage, ProblemExample>;

export interface ProblemTestCase {
  input: string;
  output: string;
}

export type CodeSnippetsMap = Record<SupportedLanguage, string>;

// ==========================================
// Prisma Models
// ==========================================

export interface User {
  id: string;
  clerkId: string;
  username: string;
  email: string;
  role: UserRole;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  problems?: Problem[];
  submission?: Submission[];
  solvedProblem?: ProblemSolved[];
  playlist?: Playlist[];
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  tags: string[];
  example?: unknown;
  hints?: string | null;
  editorial?: string | null;
  constraints: string;
  codeSnippets?: unknown;
  testCases?: unknown;
  referenceSolutions?: unknown;
  userId: string;
  user?: User;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  submission?: Submission[];
  solvedBy?: Array<string | ProblemSolved>;
  problemInPlaylist?: ProblemInPlaylist[];
}

export interface TestCasesResult {
  id: string;
  submissionId: string;
  testCases: number;
  passed: boolean;
  input?: string | null;
  stdout?: string | null;
  expected: string;
  stderr?: string | null;
  compileOutput?: string | null;
  status: string;
  memory?: string | null;
  time?: string | null;
  createdAt?: Date | string;
}

export type TestCaseResult = TestCasesResult;

export interface Submission {
  id: string;
  userId: string;
  problemId: string;
  sourceCode?: unknown; // Matches Prisma JsonValue
  language: string;
  stdin?: string | null;
  stdout?: string | null;
  stderr?: string | null;
  compileOutput?: string | null;
  status: string;
  memory: string | null;
  time: string | null;
  createdAt: Date | string;
  user?: User;
  problem?: Pick<Problem, "id" | "title" | "difficulty" | "tags">;
  testCases?: TestCasesResult[];
}

export interface ProblemSolved {
  id: string;
  userId: string;
  problemId: string;
  createdAt?: Date | string;
  user?: User;
  problem?: Problem;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string | null;
  userId: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  problemInPlaylist?: ProblemInPlaylist[];
  problems?: ProblemInPlaylist[];
}

export interface ProblemInPlaylist {
  id: string;
  playlistId: string;
  problemId: string;
  createdAt?: Date | string;
  playlist?: Playlist;
  problem?: Problem;
}

// ==========================================
// Judge0 & API Responses
// ==========================================

export interface ExecutionResponse {
  success?: boolean;
  message?: string;
  error?: string;
  submission?: Submission | null;
}

export interface Judge0SubmissionPayload {
  source_code: string;
  language_id: number;
  stdin?: string;
  expected_output?: string;
}

export interface Judge0Result {
  token?: string;
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  message?: string | null;
  time: string | null;
  memory: number | null;
  status: {
    id: number;
    description: string;
  };
}

export interface PaginationDisplayRange {
  start: number;
  end: number;
  total: number;
}

export interface ActionResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
