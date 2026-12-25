"use client";

import { ModeToggle } from "@/components/mode-toggler";
import { Button } from "@/components/ui/button";
import { ChevronRight, Loader2, Play, Send } from "lucide-react";
import Link from "next/link";

interface ProblemHeaderProps {
  problem: any;
  onRun?: () => void;
  onSubmit?: () => void;
  isRunning?: boolean;
  isSubmitting?: boolean;
}

export function ProblemHeader({
  problem,
  onRun,
  onSubmit,
  isRunning = false,
  isSubmitting = false,
}: ProblemHeaderProps) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-zinc-200/90 bg-white px-3.5 dark:border-zinc-800/80 dark:bg-[#0d0f14] sm:px-4 md:grid md:grid-cols-[1fr_auto_1fr]">
      {/* Left: Subtle CodeForge Mark + Breadcrumb */}
      <div className="flex min-w-0 items-center gap-1.5">
        <Link
          href="/"
          title="CodeForge Home"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800/80"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            fill="none"
            width={20}
            height={20}
          >
            <defs>
              <linearGradient
                id="ide-logo-grad"
                x1="5"
                y1="5"
                x2="43"
                y2="43"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#38BDF8" />
                <stop offset="0.52" stopColor="#6366F1" />
                <stop offset="1" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <path
              d="M30.5 5H17.5C10.6 5 5 10.6 5 17.5V30.5C5 37.4 10.6 43 17.5 43H30.5C37.4 43 43 37.4 43 30.5V24"
              stroke="url(#ide-logo-grad)"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M20 17L13 24L20 31M28 17L35 24L28 31"
              className="stroke-zinc-950 dark:stroke-white"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-600" />

        <Link
          href="/problems"
          className="shrink-0 rounded-md px-1.5 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100"
        >
          Problems
        </Link>

        <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-600 md:block" />

        <span className="hidden truncate text-[13px] font-medium text-zinc-900 dark:text-zinc-100 md:inline">
          {problem?.title}
        </span>
      </div>

      {/* Center: Focused Run & Submit Controls */}
      <div className="flex items-center justify-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onRun}
          disabled={isRunning || isSubmitting}
          className="h-8 gap-1.5 rounded-lg border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700/80 dark:bg-zinc-800/70 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          {isRunning ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Play className="h-3.5 w-3.5 text-zinc-600 dark:text-zinc-300" />
          )}
          <span>{isRunning ? "Running..." : "Run"}</span>
        </Button>

        <Button
          type="button"
          size="sm"
          onClick={onSubmit}
          disabled={isRunning || isSubmitting}
          className="h-8 gap-1.5 rounded-lg bg-emerald-600 px-3.5 text-xs font-medium text-white hover:bg-emerald-500"
        >
          {isSubmitting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Send className="h-3.5 w-3.5" />
          )}
          <span>{isSubmitting ? "Submitting..." : "Submit"}</span>
        </Button>
      </div>

      {/* Right: Theme Toggle */}
      <div className="flex items-center justify-end">
        <ModeToggle />
      </div>
    </header>
  );
}
