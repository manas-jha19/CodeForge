import { onBoardUser } from "@/modules/auth/actions";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Code2,
  Play,
  Terminal,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

const TECH_STACK = [
  "Next.js",
  "TypeScript",
  "Prisma ORM",
  "PostgreSQL",
  "Clerk Auth",
  "Judge0",
  "Tailwind CSS",
];

const FEATURES = [
  {
    icon: Terminal,
    title: "In-Browser Code Editor",
    description:
      "Write and run JavaScript, Python, and Java code directly in the browser with test-case evaluation powered by Judge0.",
  },
  {
    icon: Bookmark,
    title: "Custom Study Playlists",
    description:
      "Group problems into personal playlists so you can organize topics and revise important questions before interviews.",
  },
  {
    icon: UserCheck,
    title: "Profile & Submission History",
    description:
      "Track solved problems by difficulty, inspect past verdicts, and view your coding activity from one dashboard.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Choose a problem",
    description:
      "Browse the catalog and filter challenges by difficulty level or DSA topic.",
  },
  {
    step: "02",
    title: "Code and run test cases",
    description:
      "Write your solution in the split-screen editor and verify output against sample and hidden test cases.",
  },
  {
    step: "03",
    title: "Track your progress",
    description:
      "Every submission is saved to your profile along with runtime, memory, and status.",
  },
];

const SAMPLE_CODE = [
  {
    line: 1,
    code: (
      <>
        <span className="text-violet-400">function</span>{" "}
        <span className="text-sky-300">twoSum</span>
        <span className="text-zinc-400">(nums, target) {"{"}</span>
      </>
    ),
  },
  {
    line: 2,
    code: (
      <>
        {"  "}
        <span className="text-violet-400">const</span>{" "}
        <span className="text-zinc-200">seen</span>{" "}
        <span className="text-cyan-400">=</span>{" "}
        <span className="text-violet-400">new</span>{" "}
        <span className="text-emerald-300">Map</span>
        <span className="text-zinc-400">();</span>
      </>
    ),
  },
  {
    line: 3,
    code: (
      <>
        {"  "}
        <span className="text-violet-400">for</span>
        <span className="text-zinc-400"> (</span>
        <span className="text-violet-400">let</span>{" "}
        <span className="text-zinc-200">i</span>{" "}
        <span className="text-cyan-400">=</span>{" "}
        <span className="text-amber-300">0</span>
        <span className="text-zinc-400">; i &lt; nums.length; i++) {"{"}</span>
      </>
    ),
  },
  {
    line: 4,
    code: (
      <>
        {"    "}
        <span className="text-violet-400">const</span>{" "}
        <span className="text-zinc-200">diff</span>{" "}
        <span className="text-cyan-400">=</span>{" "}
        <span className="text-zinc-200">target - nums[i];</span>
      </>
    ),
  },
  {
    line: 5,
    code: (
      <>
        {"    "}
        <span className="text-violet-400">if</span>
        <span className="text-zinc-400"> (seen.</span>
        <span className="text-sky-300">has</span>
        <span className="text-zinc-400">(diff)) </span>
        <span className="text-violet-400">return</span>
        <span className="text-zinc-400"> [seen.</span>
        <span className="text-sky-300">get</span>
        <span className="text-zinc-400">(diff), i];</span>
      </>
    ),
  },
  {
    line: 6,
    code: (
      <>
        {"    "}
        <span className="text-zinc-200">seen.</span>
        <span className="text-sky-300">set</span>
        <span className="text-zinc-400">(nums[i], i);</span>
      </>
    ),
  },
  { line: 7, code: <span className="text-zinc-400">{"  }"}</span> },
  {
    line: 8,
    code: (
      <>
        {"  "}
        <span className="text-violet-400">return</span>{" "}
        <span className="text-zinc-400">[];</span>
      </>
    ),
  },
  { line: 9, code: <span className="text-zinc-400">{"}"}</span> },
];

async function UserSync() {
  await onBoardUser();
  return null;
}

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-white font-sans text-zinc-900 antialiased dark:bg-[#05070e] dark:text-zinc-100">
      <Suspense fallback={null}>
        <UserSync />
      </Suspense>

      {/* HERO SECTION */}
      <section className="relative isolate w-full border-b border-zinc-200/80 pb-16 pt-24 dark:border-white/[0.07] sm:pb-20 sm:pt-28">
        {/* Subtle background grid & soft top light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-120 overflow-hidden"
        >
          <div className="absolute left-1/2 -top-56 h-88 w-3xl -translate-x-1/2 rounded-full bg-blue-500/10 blur-[110px] dark:bg-blue-500/15" />
          <div
            className="absolute inset-0 bg-[linear-gradient(to_right,rgba(113,113,122,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(113,113,122,0.08)_1px,transparent_1px)] bg-size-[48px_48px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)]"
            style={{
              maskImage:
                "radial-gradient(ellipse 70% 60% at 50% 0%, #000 0%, transparent 85%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 60% at 50% 0%, #000 0%, transparent 85%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Headline & CTAs */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-white/10 dark:bg-white/4 dark:text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>CodeForge</span>
              <span className="text-zinc-300 dark:text-zinc-600">·</span>
              <span>DSA Practice Platform</span>
            </div>

            <h1 className="font-heading text-3xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-white sm:text-5xl sm:leading-[1.1]">
              Practice coding problems in a clean, fast workspace.
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-400 sm:text-base">
              Solve JavaScript, Python, and Java challenges with real Judge0
              execution, save custom playlists, and track every submission in
              your profile.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/problems"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Start Solving</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <Link
                href="/profile"
                className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-white/12 dark:bg-white/4 dark:text-zinc-100 dark:hover:bg-white/8"
              >
                View Profile
              </Link>

              <Link
                href="/about"
                className="inline-flex h-10 items-center justify-center gap-1 rounded-xl px-3 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
              >
                <span>About</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Clean Split-Pane Workspace Preview */}
          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-zinc-200 bg-[#0c0f17] text-zinc-100 shadow-xl dark:border-white/10 dark:shadow-2xl">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/8 bg-[#090c14] px-4 py-2.5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                </div>
                <span className="font-mono text-xs text-zinc-300">
                  solution.js
                </span>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="hidden rounded-md border border-white/8 bg-white/4 px-2 py-0.5 text-zinc-300 sm:inline-block">
                  JavaScript
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Accepted
                </span>
              </div>
            </div>

            {/* Split Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Problem Statement */}
              <div className="flex flex-col justify-between border-b border-white/8 p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-heading text-sm font-semibold text-white">
                      1. Two Sum
                    </h2>
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                      Easy
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-zinc-400">
                    Given an array of integers{" "}
                    <code className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">
                      nums
                    </code>{" "}
                    and an integer{" "}
                    <code className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">
                      target
                    </code>
                    , return indices of the two numbers that add up to{" "}
                    <code className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11px] text-zinc-200">
                      target
                    </code>
                    .
                  </p>

                  <div className="mt-4 rounded-xl border border-white/[0.07] bg-[#080a10] p-3.5 font-mono text-[11px] leading-5">
                    <div className="text-zinc-400">
                      Input:{" "}
                      <span className="text-zinc-200">
                        nums = [2, 7, 11, 15], target = 9
                      </span>
                    </div>
                    <div className="mt-1 text-zinc-400">
                      Output: <span className="text-emerald-300">[0, 1]</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/6 pt-3.5">
                  {["Array", "Hash Map"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/8 bg-white/3 px-2 py-0.5 text-[11px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Code Preview */}
              <div className="flex flex-col bg-[#080a10] lg:col-span-7">
                <div className="overflow-x-auto py-4 font-mono text-xs leading-6">
                  <div className="min-w-max">
                    {SAMPLE_CODE.map((item) => (
                      <div
                        key={item.line}
                        className="grid grid-cols-[2.25rem_1fr] gap-x-3 px-4"
                      >
                        <span className="select-none text-right tabular-nums text-zinc-600">
                          {item.line}
                        </span>
                        <div className="whitespace-pre">{item.code}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/8 bg-[#06080d] px-4 py-2.5 font-mono text-[11px] text-zinc-400">
                  <span className="text-emerald-300">
                    3 / 3 test cases passed
                  </span>
                  <div className="flex items-center gap-4 tabular-nums">
                    <span>Runtime: 38 ms</span>
                    <span>Memory: 42.1 MB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack Row */}
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Built with
            </span>
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-white/8 dark:bg-[#0c0f17] dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
              Everything you need for daily DSA practice
            </h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Simple tools focused on solving problems, testing edge cases, and
              staying consistent.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#0c0f17]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-semibold text-zinc-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-zinc-200/80 bg-zinc-50/70 py-16 dark:border-white/[0.07] dark:bg-[#080b12]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
              How it works
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/8 dark:bg-[#0c0f17]"
              >
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400">
                  {item.step}
                </span>
                <h3 className="mt-3 font-heading text-base font-semibold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPACT CTA */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-8 dark:border-white/8 dark:bg-[#0c0f17] sm:flex-row sm:items-center sm:px-9">
          <div>
            <h2 className="font-heading text-xl font-bold tracking-[-0.02em] text-zinc-950 dark:text-white sm:text-2xl">
              Ready to solve your next problem?
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Jump into the problem set and test your code with Judge0.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
            <Link
              href="/problems"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <span>Browse Problems</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex h-10 items-center justify-center rounded-xl border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-white/12 dark:bg-white/4 dark:text-zinc-200 dark:hover:bg-white/8"
            >
              About CodeForge
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-200/80 bg-white py-8 dark:border-white/[0.07] dark:bg-[#05070e]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-600 dark:text-zinc-400 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-400">
              <Code2 className="h-3.5 w-3.5" />
            </span>
            <span className="font-heading font-semibold text-zinc-900 dark:text-zinc-100">
              CodeForge
            </span>
            <span className="text-zinc-300 dark:text-zinc-700">·</span>
            <span>Built by Manas Jha</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
            <Link
              href="/problems"
              className="transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              Problems
            </Link>
            <Link
              href="/profile"
              className="transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              Profile
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              About
            </Link>
            <a
              href="https://github.com/manas-jha19/CodeForge"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950 dark:hover:text-white"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
