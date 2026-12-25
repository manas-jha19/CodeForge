import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Layers3,
  ListChecks,
  Terminal,
  Trophy,
} from "lucide-react";
import { Suspense } from "react";
import LoadingSpinner from "@/components/loading-spinner";

const capabilities = [
  {
    number: "01",
    icon: Code2,
    title: "Solve real problems",
    description:
      "Practice programming with thoughtfully structured problems that help you strengthen your problem-solving skills.",
  },
  {
    number: "02",
    icon: Terminal,
    title: "Write and execute code",
    description:
      "Work in a dedicated coding environment, choose your language, run your solution and evaluate the results.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Build your own collections",
    description:
      "Organize interesting problems into playlists and keep your learning journey structured.",
  },
  {
    number: "04",
    icon: ListChecks,
    title: "Track your progress",
    description:
      "Review your submissions, revisit previous attempts and understand how your solutions improve over time.",
  },
];

const technologies = [
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Prisma",
  "Clerk",
  "Docker",
  "Monaco Editor",
  "Judge0",
];

function AboutContent() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:px-10 md:pb-32 md:pt-36">
          <div className="mb-10 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              About CodeForge
            </span>
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-8xl">
            Think clearly.
            <br />
            <span className="text-muted-foreground">Code confidently.</span>
          </h1>

          <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
              A focused space for developers to practice problem-solving,
              experiment with code and make consistent progress.
            </p>

            <Link
              href="/problems"
              className="group inline-flex w-fit items-center gap-3 border-b border-foreground pb-2 text-sm font-medium transition-colors hover:text-muted-foreground"
            >
              Explore problems
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-32">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            The idea
          </p>
          <h2 className="mt-5 max-w-sm text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Better at coding, one problem at a time.
          </h2>
        </div>

        <div className="space-y-6 text-base leading-8 text-muted-foreground">
          <p>
            Learning to code is not just about understanding syntax. It is about
            approaching unfamiliar problems, testing different ideas and
            learning from mistakes.
          </p>
          <p>
            CodeForge brings the essential parts of that process together. From
            exploring coding challenges to executing solutions and organizing
            your practice, everything has a clear purpose.
          </p>
          <p>
            No unnecessary distractions. Just a practical environment where you
            can spend more time thinking, writing and improving your code.
          </p>
        </div>
      </section>

      {/* Platform preview */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
                The workspace
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Everything in one place.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-muted-foreground">
              A clean environment designed around the actual coding workflow.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-border bg-background shadow-2xl shadow-black/4">
            <div className="flex h-12 items-center justify-between border-b border-border px-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs text-muted-foreground">
                CodeForge / Workspace
              </span>
              <Braces className="h-4 w-4 text-muted-foreground" />
            </div>

            <div className="grid min-h-75 md:grid-cols-2">
              <div className="border-b border-border p-6 md:border-b-0 md:border-r md:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    PROBLEM / 001
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                    Easy
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight">
                  Two Sum
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Given an array of integers and a target, return the indices of
                  the two numbers that add up to the target.
                </p>

                <div className="mt-8 border-t border-border pt-5">
                  <p className="text-xs text-muted-foreground">YOUR WORKFLOW</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {["Understand", "Implement", "Execute"].map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-muted px-3 py-2 text-xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#111318] p-6 font-mono text-sm text-slate-300 md:p-8">
                <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs text-slate-400">solution.js</span>
                  <span className="text-xs text-emerald-400">JavaScript</span>
                </div>

                <div className="space-y-3 leading-6">
                  <p>
                    <span className="text-purple-400">function</span>{" "}
                    <span className="text-yellow-200">twoSum</span>
                    (nums, target) {"{"}
                  </p>
                  <p className="pl-5 text-slate-500">
                    // Your solution starts here
                  </p>
                  <p className="pl-5">
                    <span className="text-purple-400">const</span> map ={" "}
                    <span className="text-purple-400">new</span> Map();
                  </p>
                  <p className="pl-5">
                    <span className="text-purple-400">for</span> (
                    <span className="text-purple-400">let</span> i = 0; i{" < "}
                    nums.length; i++) {"{"}
                  </p>
                  <p className="pl-10 text-slate-400">// Think. Write. Test.</p>
                  <p className="pl-5">{"}"}</p>
                  <p>{"}"}</p>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-slate-400">
                    Ready to execute
                  </span>
                  <span className="rounded-md bg-emerald-500 px-4 py-2 text-xs font-medium text-black">
                    Run code
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Illustrative workspace preview.
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
        <div className="mb-14 max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            What you can do
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
            Built around the way developers learn.
          </h2>
        </div>

        <div className="grid gap-x-12 md:grid-cols-2">
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group border-t border-border py-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {item.number}
                  </span>
                  <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
                </div>

                <h3 className="mt-7 text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Technology */}
      <section className="border-y border-border">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Under the hood
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight">
              Built with modern technology.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              A modern foundation focused on performance, reliable data
              management and a smooth developer experience.
            </p>
          </div>

          <div className="flex flex-wrap content-start gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-border px-5 py-3 text-sm transition-colors hover:bg-muted"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-36">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
              Your next step
            </p>
            <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">
              The best way to improve is to keep building.
            </h2>
          </div>

          <Link
            href="/problems"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-lg bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
          >
            Start practicing
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
          </Link>
        </div>

        <div className="mt-24 flex items-center justify-between border-t border-border pt-6">
          <span className="text-sm font-semibold tracking-tight">
            CodeForge<span className="text-muted-foreground">.</span>
          </span>
          <span className="text-xs text-muted-foreground">
            Made for people who love to build.
          </span>
        </div>
      </section>
    </main>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<LoadingSpinner name="About" />}>
      <AboutContent />
    </Suspense>
  );
}
