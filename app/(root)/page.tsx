import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { onBoardUser } from "@/modules/auth/actions";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  Flame,
  Layers,
  Lock,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  Timer,
  Trophy,
  UserCheck,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

const techStack = [
  "Next.js App Router",
  "TypeScript",
  "Prisma ORM",
  "Clerk Auth",
  "Tailwind CSS",
  "shadcn/ui",
];

const workflowSteps = [
  {
    step: "01",
    icon: Layers,
    title: "Choose a Challenge",
    description:
      "Browse curated DSA problems by difficulty tier and core interview patterns.",
  },
  {
    step: "02",
    icon: Terminal,
    title: "Code & Verify",
    description:
      "Write solutions inside the browser editor and validate output against test cases.",
  },
  {
    step: "03",
    icon: UserCheck,
    title: "Track Your Progress",
    description:
      "Keep solved counts, verdicts, and consistency metrics synced inside your profile.",
  },
];

const problemCategories = [
  {
    level: "Foundation",
    title: "Easy & Core Logic",
    description:
      "Arrays, strings, hash maps, and clean complexity habits for daily warmups.",
    href: "/problems?difficulty=EASY",
    tag: "Start here",
    bar: "bg-emerald-400",
    pill: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  {
    level: "Interview",
    title: "Medium DSA",
    description:
      "Trees, graphs, BFS/DFS, binary search, and sliding window patterns.",
    href: "/problems?difficulty=MEDIUM",
    tag: "Core prep",
    bar: "bg-blue-400",
    pill: "border-blue-500/25 bg-blue-500/10 text-blue-700 dark:text-blue-300",
  },
  {
    level: "Optimization",
    title: "Hard & DP",
    description:
      "State transitions, memoization, shortest paths, and tight edge cases.",
    href: "/problems?difficulty=HARD",
    tag: "Deep dive",
    bar: "bg-violet-400",
    pill: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
  {
    level: "Management",
    title: "Admin Studio",
    description:
      "Author new coding challenges, test cases, and difficulty tags securely.",
    href: "/create-problem",
    tag: "Role-gated",
    bar: "bg-cyan-400",
    pill: "border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  },
];

const sampleCodeLines = [
  {
    n: 1,
    content: (
      <>
        <span className="text-violet-400">function</span>{" "}
        <span className="text-sky-300">twoSum</span>
        <span className="text-zinc-400">(</span>
        <span className="text-zinc-200">nums</span>
        <span className="text-zinc-400">:</span>{" "}
        <span className="text-amber-300">number</span>
        <span className="text-zinc-400">[],</span>{" "}
        <span className="text-zinc-200">target</span>
        <span className="text-zinc-400">:</span>{" "}
        <span className="text-amber-300">number</span>
        <span className="text-zinc-400">):</span>{" "}
        <span className="text-amber-300">number</span>
        <span className="text-zinc-400">[] {"{"}</span>
      </>
    ),
  },
  {
    n: 2,
    indent: true,
    content: (
      <>
        <span className="text-violet-400">const</span>{" "}
        <span className="text-zinc-200">seen</span>{" "}
        <span className="text-cyan-400">=</span>{" "}
        <span className="text-violet-400">new</span>{" "}
        <span className="text-emerald-300">Map</span>
        <span className="text-zinc-400">&lt;</span>
        <span className="text-amber-300">number</span>
        <span className="text-zinc-400">,</span>{" "}
        <span className="text-amber-300">number</span>
        <span className="text-zinc-400">&gt;();</span>
      </>
    ),
  },
  { n: 3, content: <>&nbsp;</> },
  {
    n: 4,
    indent: true,
    content: (
      <>
        <span className="text-violet-400">for</span>{" "}
        <span className="text-zinc-400">(</span>
        <span className="text-violet-400">let</span>{" "}
        <span className="text-zinc-200">i</span>{" "}
        <span className="text-cyan-400">=</span>{" "}
        <span className="text-amber-300">0</span>
        <span className="text-zinc-400">; i &lt; nums.length; i++) {"{"}</span>
      </>
    ),
  },
  {
    n: 5,
    indent2: true,
    content: (
      <>
        <span className="text-violet-400">const</span>{" "}
        <span className="text-zinc-200">complement</span>{" "}
        <span className="text-cyan-400">=</span>{" "}
        <span className="text-zinc-200">target</span>{" "}
        <span className="text-cyan-400">-</span>{" "}
        <span className="text-zinc-200">nums[i];</span>
      </>
    ),
  },
  {
    n: 6,
    indent2: true,
    content: (
      <>
        <span className="text-violet-400">if</span>{" "}
        <span className="text-zinc-400">(</span>
        <span className="text-zinc-200">seen.</span>
        <span className="text-sky-300">has</span>
        <span className="text-zinc-400">(complement))</span>{" "}
        <span className="text-violet-400">return</span>{" "}
        <span className="text-zinc-400">[seen.</span>
        <span className="text-sky-300">get</span>
        <span className="text-zinc-400">(complement)!, i];</span>
      </>
    ),
  },
  {
    n: 7,
    indent2: true,
    content: (
      <>
        <span className="text-zinc-200">seen.</span>
        <span className="text-sky-300">set</span>
        <span className="text-zinc-400">(nums[i], i);</span>
      </>
    ),
  },
  {
    n: 8,
    indent: true,
    content: <span className="text-zinc-400">{"}"}</span>,
  },
  {
    n: 9,
    indent: true,
    content: (
      <>
        <span className="text-violet-400">return</span>{" "}
        <span className="text-zinc-400">[];</span>
      </>
    ),
  },
  {
    n: 10,
    content: <span className="text-zinc-400">{"}"}</span>,
  },
];

// Silent background onboarding so unauthenticated recruiters see the hero immediately
async function UserSync() {
  try {
    await onBoardUser();
  } catch {
    // Gracefully skip onboarding for signed-out visitors
  }
  return null;
}

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-white font-sans text-zinc-900 antialiased selection:bg-blue-500/20 selection:text-blue-900 dark:bg-[#03050a] dark:text-zinc-100 dark:selection:bg-cyan-400/20 dark:selection:text-cyan-200">
      <Suspense fallback={null}>
        <UserSync />
      </Suspense>

      {/* HERO SECTION */}
      <section className="relative isolate w-full overflow-hidden border-b border-zinc-200/70 pb-20 pt-24 dark:border-white/[0.06] sm:pb-24 sm:pt-32">
        {/* Seamless Ambient Glows + Architectural 1px Feathered Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          {/* Central Top Spotlight */}
          <div className="absolute left-1/2 top-[-16rem] h-[36rem] w-[72rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/20 via-cyan-400/15 to-indigo-500/20 blur-[140px] dark:from-blue-600/25 dark:via-cyan-400/15 dark:to-violet-600/18" />
          {/* Soft Corner Blurs */}
          <div className="absolute -left-40 top-1/2 h-[28rem] w-[28rem] rounded-full bg-blue-500/10 blur-[130px] dark:bg-blue-600/12" />
          <div className="absolute -right-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[140px] dark:bg-cyan-500/12" />

          {/* Clean Subtle Hairline Grid (Replaces speckled dots) */}
          <div
            className="absolute inset-0 bg-[linear-gradient(to_right,rgba(113,113,122,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(113,113,122,0.12)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)]"
            style={{
              maskImage:
                "radial-gradient(ellipse 75% 65% at 50% 28%, #000 10%, transparent 90%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 65% at 50% 28%, #000 10%, transparent 90%)",
            }}
          />

          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent dark:from-[#03050a]" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Centered Headline Block */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white/80 px-4 py-1.5 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-md dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>CodeForge</span>
              <span className="text-zinc-400 dark:text-zinc-600">•</span>
              <span className="text-zinc-500 dark:text-zinc-400">
                Next.js · Prisma ORM · Clerk Auth
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-[-0.04em] text-zinc-950 dark:text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
              Solve DSA problems in a workspace{" "}
              <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-300 dark:to-emerald-300">
                built for speed
              </span>
              .
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg">
              Write solutions in an integrated browser editor, validate against
              test cases, manage challenges with role-based admin tools, and
              track your growth in one developer profile.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/problems">
                <Button
                  size="lg"
                  className="group h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                >
                  <Play className="mr-2 h-4 w-4 fill-current" />
                  Start Solving
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>

              <Link href="/profile">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-xl border-zinc-300/90 bg-white/80 px-6 text-sm font-semibold text-zinc-800 backdrop-blur-md transition hover:border-zinc-400 hover:bg-zinc-50 dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-zinc-100 dark:hover:border-white/[0.2] dark:hover:bg-white/[0.08]"
                >
                  View Profile
                </Button>
              </Link>

              <Link href="/about">
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-12 rounded-xl px-4 text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-white"
                >
                  Architecture
                  <ArrowUpRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* FULL-WIDTH SPLIT-PANE WORKSPACE SHOWCASE (Zero Line-Wrapping!) */}
          <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
            {/* Soft Outer Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-blue-600/20 via-cyan-400/12 to-indigo-500/18 opacity-80 blur-3xl dark:opacity-70"
            />

            <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-[#090c14] text-zinc-100 shadow-2xl ring-1 ring-white/10 dark:border-white/[0.12]">
              {/* Top Specular Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent"
              />

              {/* IDE Chrome Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.025] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/85" />
                  </div>
                  <div className="mx-1 h-4 w-px bg-white/10" />
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300">
                    <Code2 className="h-3.5 w-3.5 text-cyan-400" />
                    two-sum.ts
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 sm:inline-block">
                    TypeScript
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[11px] font-medium text-zinc-200">
                    <Play className="h-3 w-3 text-cyan-400" />
                    Run
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    Accepted
                  </span>
                </div>
              </div>

              {/* Split-Pane Body */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Pane: Problem Description */}
                <div className="border-b border-white/[0.08] bg-white/[0.015] p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-white">
                      1. Two Sum
                    </h2>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                      Easy
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-6 text-zinc-400">
                    Given an array of integers{" "}
                    <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-zinc-200">
                      nums
                    </code>{" "}
                    and an integer{" "}
                    <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-zinc-200">
                      target
                    </code>
                    , return indices of the two numbers such that they add up to{" "}
                    <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-zinc-200">
                      target
                    </code>
                    .
                  </p>

                  {/* Sample Example Box */}
                  <div className="mt-4 rounded-xl border border-white/[0.07] bg-black/40 p-3.5 font-mono text-[11px] leading-5">
                    <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Example 1
                    </div>
                    <div>
                      <span className="text-zinc-500">Input: </span>
                      <span className="text-zinc-200">
                        nums = [2, 7, 11, 15], target = 9
                      </span>
                    </div>
                    <div>
                      <span className="text-zinc-500">Output: </span>
                      <span className="text-emerald-300">[0, 1]</span>
                    </div>
                  </div>

                  {/* Topic Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {["Array", "Hash Map", "O(n) Optimal"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[10px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Pane: Syntax-Highlighted Editor + Verdict Strip */}
                <div className="flex flex-col lg:col-span-7">
                  <div className="overflow-x-auto px-5 py-5 font-mono text-[12px] leading-6 sm:text-[12.5px]">
                    <div className="min-w-max space-y-0.5">
                      {sampleCodeLines.map((line) => (
                        <div
                          key={line.n}
                          className="grid grid-cols-[1.5rem_1fr] gap-x-4"
                        >
                          <span className="select-none text-right text-zinc-600">
                            {line.n}
                          </span>
                          <div
                            className={`whitespace-pre ${
                              line.indent2 ? "pl-8" : line.indent ? "pl-4" : ""
                            }`}
                          >
                            {line.content}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Console / Verdict Bar */}
                  <div className="mt-auto border-t border-white/[0.08] bg-black/35 px-5 py-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                        {["Case 1", "Case 2", "Case 3"].map((c) => (
                          <span
                            key={c}
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            {c}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-400">
                        <span className="inline-flex items-center gap-1">
                          <Timer className="h-3.5 w-3.5 text-cyan-400" />
                          38ms
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Cpu className="h-3.5 w-3.5 text-blue-400" />
                          O(n) space
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack Strip (Instant clarity for recruiters & tech leads) */}
          <div className="mx-auto mt-14 flex max-w-4xl flex-wrap items-center justify-center gap-x-3 gap-y-2.5">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Built With
            </span>
            {techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-zinc-200/85 bg-zinc-50 px-3.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ASYMMETRIC BENTO GRID: ENGINEERING HIGHLIGHTS */}
      <section id="features" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <Badge
              variant="outline"
              className="mb-4 rounded-full border-blue-500/25 bg-blue-500/[0.07] px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-cyan-400/25 dark:bg-cyan-400/[0.07] dark:text-cyan-300"
            >
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              Platform Architecture
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl lg:text-5xl">
              Engineered like a real{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                production product
              </span>
            </h2>
            <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400 sm:text-lg">
              Every module—authentication, problem creation, editor workflows,
              and profile tracking—connects cleanly end-to-end.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Bento Card 1: Grading Pipeline */}
            <div className="group relative overflow-hidden rounded-3xl border border-zinc-200/85 bg-white p-7 transition-all duration-300 hover:border-blue-500/40 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-cyan-400/35 lg:col-span-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 dark:bg-cyan-500/10"
              />
              <div className="relative flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
                    <Zap className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Structured Problem-Solving & Grading Flow
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    Write code in the integrated editor, execute against sample
                    and edge test cases, and capture clear verdicts inside your
                    submission history.
                  </p>
                </div>

                {/* Mini Pipeline Graphic */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {[
                    { label: "01. Write", value: "Starter Template" },
                    { label: "02. Evaluate", value: "Test Case Suite" },
                    { label: "03. Persist", value: "Verdict Saved" },
                  ].map((node) => (
                    <div
                      key={node.label}
                      className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-3.5 py-3 dark:border-white/[0.08] dark:bg-[#090c14]"
                    >
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                        {node.label}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {node.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento Card 2: Developer Profile Analytics */}
            <div className="group relative overflow-hidden rounded-3xl border border-zinc-200/85 bg-white p-7 transition-all duration-300 hover:border-blue-500/40 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-cyan-400/35 lg:col-span-5">
              <div className="relative flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                      <UserCheck className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      <Flame className="h-3 w-3" />
                      Progress View
                    </span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Personal Profile & Breakdown
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    Dedicated profile dashboard displaying solved challenges and
                    account activity synced per user.
                  </p>
                </div>

                {/* Illustrative Difficulty Bars */}
                <div className="space-y-3 rounded-xl border border-zinc-200/80 bg-zinc-50 p-4 dark:border-white/[0.08] dark:bg-[#090c14]">
                  {[
                    { name: "Easy", width: "w-4/5", color: "bg-emerald-400" },
                    { name: "Medium", width: "w-3/5", color: "bg-blue-400" },
                    { name: "Hard", width: "w-2/5", color: "bg-violet-400" },
                  ].map((bar) => (
                    <div key={bar.name} className="space-y-1">
                      <div className="flex justify-between font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        <span>{bar.name}</span>
                        <span>Track</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/[0.08]">
                        <div
                          className={`h-full rounded-full ${bar.width} ${bar.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento Card 3: Clerk Auth & Admin RBAC */}
            <div className="group relative overflow-hidden rounded-3xl border border-zinc-200/85 bg-white p-7 transition-all duration-300 hover:border-blue-500/40 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-cyan-400/35 lg:col-span-5">
              <div className="relative flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-600 dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-300">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Clerk Auth & Admin Studio
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    Protected authentication flow with role-gated routes so only
                    admins can create and publish new coding problems.
                  </p>
                </div>

                {/* Mini Role Matrix */}
                <div className="space-y-2 rounded-xl border border-zinc-200/80 bg-zinc-50 p-3.5 text-xs dark:border-white/[0.08] dark:bg-[#090c14]">
                  <div className="flex items-center justify-between rounded-lg border border-white/[0.05] px-2.5 py-2">
                    <span className="font-mono text-zinc-700 dark:text-zinc-300">
                      /problems & /profile
                    </span>
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                      Authenticated
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/[0.05] px-2.5 py-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-zinc-700 dark:text-zinc-300">
                      <Lock className="h-3 w-3 text-cyan-500" />
                      /create-problem
                    </span>
                    <span className="rounded bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-700 dark:text-cyan-300">
                      ADMIN Only
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento Card 4: Prisma ORM Schema Snapshot */}
            <div className="group relative overflow-hidden rounded-3xl border border-zinc-200/85 bg-white p-7 transition-all duration-300 hover:border-blue-500/40 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-cyan-400/35 lg:col-span-7">
              <div className="relative flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="sm:max-w-[46%]">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/20 bg-sky-500/10 text-sky-600 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                    <Database className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Type-Safe Prisma Data Layer
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    Clean relational modeling linking users, coding problems,
                    and submissions via Next.js Server Actions for reliable
                    full-stack data flow.
                  </p>
                </div>

                {/* Illustrative Prisma Snippet */}
                <pre className="w-full overflow-x-auto rounded-xl border border-white/[0.08] bg-[#090c14] p-4 font-mono text-[11.5px] leading-6 text-zinc-300 sm:w-[50%]">
                  <code>
                    <span className="text-violet-400">model</span>{" "}
                    <span className="text-sky-300">Problem</span> {"{"}
                    {"\n"} id <span className="text-amber-300">String</span>{" "}
                    <span className="text-emerald-400">@id</span>
                    {"\n"} title <span className="text-amber-300">String</span>
                    {"\n"} difficulty{" "}
                    <span className="text-amber-300">Difficulty</span>
                    {"\n"} submissions{" "}
                    <span className="text-sky-300">Submission[]</span>
                    {"\n"}
                    {"}"}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS (3-STEP FLOW) */}
      <section className="border-y border-zinc-200/70 bg-zinc-50/70 py-20 dark:border-white/[0.06] dark:bg-white/[0.012]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400">
              How It Works
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
              From sign-in to accepted verdict in three steps
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {workflowSteps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-zinc-200/80 bg-white p-6 dark:border-white/[0.07] dark:bg-[#090c14]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-blue-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-zinc-400 dark:text-zinc-600">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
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

      {/* PROBLEM CATEGORIES */}
      <section id="problems" className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Badge
                variant="outline"
                className="mb-3 rounded-full border-cyan-500/25 bg-cyan-500/[0.08] px-3 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300"
              >
                <Trophy className="mr-1.5 h-3.5 w-3.5" />
                Explore CodeForge
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                Pick your next{" "}
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                  difficulty tier
                </span>
              </h2>
            </div>

            <Link href="/problems">
              <Button
                variant="outline"
                className="rounded-xl border-zinc-300 bg-white px-5 font-medium dark:border-white/[0.14] dark:bg-white/[0.03]"
              >
                Browse All Problems
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {problemCategories.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/85 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl dark:border-white/[0.08] dark:bg-[#090c14] dark:hover:border-cyan-400/40"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] ${cat.bar} opacity-80`}
                />
                <div>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cat.pill}`}
                  >
                    {cat.level}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-zinc-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-300">
                    {cat.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-zinc-200/70 pt-4 dark:border-white/[0.08]">
                  <span className="font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                    {cat.tag}
                  </span>
                  <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600 dark:group-hover:text-cyan-300" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* REFINED DARK GLASS FINAL CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-zinc-200/80 bg-[#090c14] px-6 py-20 text-center text-white shadow-2xl dark:border-white/[0.1] sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[-8rem] h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/30 via-cyan-400/20 to-violet-600/25 blur-[100px]"
          />

          <div className="relative mx-auto max-w-2xl">
            <Badge className="mb-5 border border-white/15 bg-white/[0.06] px-4 py-1.5 text-zinc-200 backdrop-blur-sm hover:bg-white/10">
              <Rocket className="mr-2 h-3.5 w-3.5 text-cyan-400" />
              Ready to practice
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Sharpen your logic, one verdict at a time.
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
              Explore the problem catalog, write clean code in the editor, and
              inspect your progress inside your CodeForge profile.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/problems">
                <Button
                  size="lg"
                  className="h-12 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-7 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                >
                  Launch CodeForge
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-xl border-white/15 bg-white/[0.05] px-6 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/10 hover:text-white"
                >
                  View Profile
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN PORTFOLIO FOOTER */}
      <footer className="border-t border-zinc-200/70 bg-white py-10 dark:border-white/[0.06] dark:bg-[#03050a]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              CodeForge
            </span>
            <span className="text-xs text-zinc-400 dark:text-zinc-600">
              · Full-Stack DSA Platform
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium sm:text-sm">
            <Link
              href="/problems"
              className="transition hover:text-zinc-900 dark:hover:text-white"
            >
              Problems
            </Link>
            <Link
              href="/profile"
              className="transition hover:text-zinc-900 dark:hover:text-white"
            >
              Profile
            </Link>
            <Link
              href="/about"
              className="transition hover:text-zinc-900 dark:hover:text-white"
            >
              About
            </Link>
            <a
              href="https://github.com/your-username"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-zinc-900 dark:hover:text-white"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://linkedin.com/in/your-username"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-zinc-900 dark:hover:text-white"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
