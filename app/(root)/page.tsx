import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { onBoardUser } from "@/modules/auth/actions";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Lightbulb,
  Play,
  Rocket,
  Star,
  Target,
  Timer,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Code2,
    title: "Interactive Coding",
    description:
      "Practice with real-world coding challenges and get instant feedback on your solutions.",
    color: "blue",
  },
  {
    icon: Trophy,
    title: "Track Progress",
    description:
      "Monitor your improvement with detailed analytics and achievement milestones.",
    color: "cyan",
  },
  {
    icon: Lightbulb,
    title: "Smart Hints",
    description:
      "Get helpful hints and guidance to solve challenging problems.",
    color: "violet",
  },
  {
    icon: Timer,
    title: "Timed Challenges",
    description:
      "Improve your speed and accuracy with timed coding challenges.",
    color: "cyan",
  },
  {
    icon: Target,
    title: "Skill Development",
    description:
      "Strengthen your problem-solving skills with structured practice.",
    color: "blue",
  },
  {
    icon: Users,
    title: "Community Learning",
    description:
      "Learn new approaches and explore different ways to solve problems.",
    color: "violet",
  },
];

const stats = [
  { number: "50K+", label: "Problems Solved" },
  { number: "10K+", label: "Active Developers" },
  { number: "25+", label: "Programming Languages" },
  { number: "98%", label: "Success Rate" },
];

const problemCategories = [
  {
    level: "Beginner",
    title: "Easy Problems",
    description:
      "Perfect for getting started with core programming concepts and clean syntax.",
    count: "500+ problems",
    color: "emerald",
  },
  {
    level: "Intermediate",
    title: "Medium Problems",
    description:
      "Build problem-solving depth with arrays, trees, graphs, and dynamic programming.",
    count: "300+ problems",
    color: "blue",
  },
  {
    level: "Advanced",
    title: "Hard Problems",
    description:
      "Master complex algorithms and optimize solutions for demanding problems.",
    count: "150+ problems",
    color: "violet",
  },
  {
    level: "Expert",
    title: "Contest Challenges",
    description:
      "Test your coding speed and algorithmic thinking under competitive constraints.",
    count: "100+ challenges",
    color: "cyan",
  },
];

const featureStyles = {
  blue: {
    icon: "bg-blue-500/10 text-blue-500 dark:bg-blue-500/15 dark:text-blue-400",
  },
  cyan: {
    icon: "bg-cyan-500/10 text-cyan-600 dark:bg-cyan-400/15 dark:text-cyan-400",
  },
  violet: {
    icon: "bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400",
  },
};

const categoryStyles = {
  emerald: {
    card: "border-emerald-200/70 bg-emerald-50/60 hover:border-emerald-400 dark:border-emerald-900/60 dark:bg-emerald-950/20 dark:hover:border-emerald-700",
    badge:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300",
    count: "text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  blue: {
    card: "border-blue-200/70 bg-blue-50/60 hover:border-blue-400 dark:border-blue-900/60 dark:bg-blue-950/20 dark:hover:border-blue-700",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300",
    count: "text-blue-700 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  violet: {
    card: "border-violet-200/70 bg-violet-50/60 hover:border-violet-400 dark:border-violet-900/60 dark:bg-violet-950/20 dark:hover:border-violet-700",
    badge:
      "bg-violet-100 text-violet-700 dark:bg-violet-900/60 dark:text-violet-300",
    count: "text-violet-700 dark:text-violet-400",
    dot: "bg-violet-500",
  },
  cyan: {
    card: "border-cyan-200/70 bg-cyan-50/60 hover:border-cyan-400 dark:border-cyan-900/60 dark:bg-cyan-950/20 dark:hover:border-cyan-700",
    badge: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/60 dark:text-cyan-300",
    count: "text-cyan-700 dark:text-cyan-400",
    dot: "bg-cyan-500",
  },
};

export default async function Home() {
  await onBoardUser();

  return (
    <main className="mt-20 min-h-screen overflow-hidden bg-white font-sans text-zinc-900 transition-colors dark:bg-[#09090b] dark:text-white">
      {/* HERO SECTION */}
      {/* HERO SECTION */}
      <section className="relative isolate flex min-h-[85vh] items-center justify-center px-4 py-24 sm:px-6 lg:py-28">
        {/* Background Effects */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {/* Blue Glow */}
          <div className="absolute left-1/2 top-0 h-112.5 w-187.5 -translate-x-1/2 rounded-full bg-blue-500/8 blur-[120px] dark:bg-blue-600/12" />

          {/* Cyan Glow */}
          <div className="absolute right-0 top-1/3 h-75 w-75 rounded-full bg-cyan-400/6 blur-[110px] dark:bg-cyan-500/8" />

          {/* Uniform Dot Pattern */}
          <div
            className="absolute inset-0 opacity-40 dark:opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(148,163,184,0.55) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Bottom Fade */}
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-white/30 dark:to-[#09090b]/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-6xl text-center">
          {/* Hero Badge */}
          <Badge
            variant="outline"
            className="mb-8 inline-flex items-center gap-2 rounded-full border-blue-500/20 bg-blue-500/[0.07] px-4 py-2 text-xs font-semibold tracking-wide text-blue-700 dark:border-cyan-400/20 dark:bg-cyan-400/6 dark:text-cyan-300 sm:text-sm"
          >
            <Star className="h-3.5 w-3.5 fill-current" />
            Join 10,000+ developers already coding
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
          </Badge>

          {/* Main Heading */}
          <h1 className="mx-auto max-w-5xl text-4xl font-extrabold leading-[1.15] tracking-tight text-zinc-950 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Master{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10 inline-block -rotate-1 rounded-2xl bg-blue-600 px-3 py-1.5 text-white shadow-xl shadow-blue-600/20 sm:px-5 sm:py-2">
                Problem
              </span>
            </span>{" "}
            Solving
            <br />
            with{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="inline-block rotate-1 rounded-2xl bg-cyan-400 px-3 py-1.5 text-slate-950 shadow-xl shadow-cyan-500/20 sm:px-5 sm:py-2">
                Code
              </span>
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-zinc-600 dark:text-zinc-400 sm:text-lg md:text-xl">
            Challenge yourself with coding problems, test solutions in an
            isolated environment, and sharpen your problem-solving skills with
            real-time feedback.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/problems">
              <Button
                size="lg"
                className="group h-12 min-w-47.5 rounded-xl bg-blue-600 px-6 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/25 dark:bg-blue-500 dark:hover:bg-blue-400 dark:hover:text-slate-950"
              >
                <Play className="mr-2 h-4 w-4 fill-current" />
                Start Coding Now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link href="/problems">
              <Button
                size="lg"
                variant="outline"
                className="h-12 min-w-47.5 rounded-xl border-zinc-300 bg-white/60 px-6 font-semibold text-zinc-800 transition-all hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-50 dark:border-white/15 dark:bg-white/3 dark:text-white dark:hover:border-cyan-400/50 dark:hover:bg-cyan-400/[0.07]"
              >
                Browse Problems
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Trust Points */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:text-sm">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Practice at your pace
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Multiple languages
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Instant feedback
            </span>
          </div>

          {/* Statistics */}
          <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-4 border-t border-zinc-200/80 pt-10 dark:border-white/10 md:grid-cols-4 md:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="group text-center">
                <div className="text-3xl font-extrabold tracking-tight text-zinc-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-400 sm:text-4xl">
                  {stat.number}
                </div>

                <div className="mt-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="border-y border-zinc-200/70 bg-zinc-50/80 py-24 dark:border-white/[0.07] dark:bg-white/2 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <Badge
              variant="outline"
              className="mb-5 rounded-full border-blue-500/20 bg-blue-500/6 px-3 py-1.5 text-blue-600 dark:text-cyan-300"
            >
              <Zap className="mr-1.5 h-3.5 w-3.5" />
              Powerful Features
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl md:text-5xl">
              Everything you need to{" "}
              <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                excel
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg">
              Built for focused practice, clean code execution, and structured
              skill growth.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              const style =
                featureStyles[feature.color as keyof typeof featureStyles];

              return (
                <Card
                  key={feature.title}
                  className="group rounded-2xl border border-zinc-200/80 bg-white/80 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/4 dark:border-white/8 dark:bg-white/2.5 dark:hover:border-cyan-400/30 dark:hover:shadow-black/20"
                >
                  <CardHeader className="p-6 pb-3">
                    <div
                      className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${style.icon}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>

                    <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="px-6 pb-6">
                    <CardDescription className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROBLEM CATEGORIES */}
      <section id="problems" className="py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <Badge
              variant="outline"
              className="mb-5 rounded-full border-cyan-500/20 bg-cyan-500/6 px-3 py-1.5 text-cyan-700 dark:text-cyan-300"
            >
              <Target className="mr-1.5 h-3.5 w-3.5" />
              Choose Your Level
            </Badge>

            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl md:text-5xl">
              Choose your{" "}
              <span className="bg-linear-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
                challenge
              </span>
            </h2>

            <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg">
              From beginner-friendly logic puzzles to advanced algorithmic
              problems.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {problemCategories.map((category) => {
              const style =
                categoryStyles[category.color as keyof typeof categoryStyles];

              return (
                <Card
                  key={category.title}
                  className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-black/20 ${style.card}`}
                >
                  <div
                    className={`absolute left-0 top-0 h-1 w-full ${style.dot}`}
                  />

                  <CardHeader className="p-6 pb-3">
                    <Badge className={`mb-4 w-fit border-0 ${style.badge}`}>
                      {category.level}
                    </Badge>

                    <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white">
                      {category.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-5 px-6 pb-6">
                    <CardDescription className="min-h-21 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                      {category.description}
                    </CardDescription>

                    <div className="flex items-center justify-between border-t border-black/6 pt-4 dark:border-white/8">
                      <span className={`text-sm font-bold ${style.count}`}>
                        {category.count}
                      </span>

                      <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-700 dark:group-hover:text-white" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link href="/problems">
              <Button
                variant="outline"
                className="rounded-xl border-zinc-300 px-6 dark:border-white/15"
              >
                Explore All Problems
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-linear-to-br from-blue-700 via-blue-600 to-cyan-600 px-6 py-20 shadow-2xl shadow-blue-950/20 sm:px-12 sm:py-24">
          {/* Decorative backgrounds */}
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-40 border-white/8" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-40 border-white/8" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff_0.7px,transparent_0.7px)] bg-size-[22px_22px] opacity-[0.08]" />

          <div className="relative mx-auto max-w-3xl text-center">
            <Badge className="mb-6 border border-white/20 bg-white/10 px-4 py-1.5 text-white hover:bg-white/15">
              <Rocket className="mr-2 h-4 w-4" />
              Your coding journey starts here
            </Badge>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              Ready to start your coding journey?
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-blue-50/90 sm:text-lg">
              Jump into the editor, run your code, and build consistency one
              problem at a time.
            </p>

            <Link href="/problems" className="mt-9 inline-block">
              <Button
                size="lg"
                className="h-12 rounded-xl bg-white px-7 font-bold text-blue-700 shadow-xl transition-all hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-2xl"
              >
                Get Started for Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
