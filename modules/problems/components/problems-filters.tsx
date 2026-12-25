"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { DIFFICULTIES } from "../constant";

export function ProblemsFilters({
  search,
  onSearchChange,
  difficulty,
  onDifficultyChange,
  selectedTag,
  onTagChange,
  allTags = [],
  hasActiveFilters = false,
  onReset,
}: any) {
  return (
    <div className="flex flex-col gap-2.5 rounded-2xl border border-zinc-200/85 bg-white/75 p-2.5 ring-1 ring-zinc-950/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/[0.1] dark:bg-[#070b14]/72 dark:ring-white/[0.02] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] lg:flex-row lg:items-center">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
        <Input
          placeholder="Search problems by title..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-9 rounded-xl border-zinc-200/70 bg-zinc-100/70 pl-9 pr-8 text-sm text-zinc-900 placeholder:text-zinc-400 focus-visible:border-blue-500/45 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-blue-500/15 dark:border-white/[0.07] dark:bg-white/[0.04] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus-visible:border-cyan-400/45 dark:focus-visible:bg-white/[0.06] dark:focus-visible:ring-cyan-400/15"
        />
        {search && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onSearchChange("")}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-zinc-400 transition hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Difficulty Switcher + Topic Select */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex h-9 items-center rounded-xl border border-zinc-200/80 bg-zinc-100/70 p-0.5 dark:border-white/[0.08] dark:bg-white/[0.03]">
          {["ALL", ...DIFFICULTIES].map((diff) => {
            const active = difficulty === diff;
            const label =
              diff === "ALL"
                ? "All"
                : diff.charAt(0) + diff.slice(1).toLowerCase();

            return (
              <button
                key={diff}
                type="button"
                onClick={() => onDifficultyChange(diff)}
                className={cn(
                  "relative h-full rounded-lg px-3 text-xs font-medium transition-all duration-200",
                  active
                    ? "bg-white text-zinc-950 shadow-xs ring-1 ring-zinc-950/[0.06] dark:bg-white/[0.1] dark:text-white dark:ring-white/[0.12]"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200",
                )}
              >
                {label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2.5 bottom-0 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent dark:via-cyan-400"
                  />
                )}
              </button>
            );
          })}
        </div>

        <Select value={selectedTag} onValueChange={onTagChange}>
          <SelectTrigger className="h-9 w-[160px] rounded-xl border-zinc-200/80 bg-zinc-100/70 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-200">
            <div className="flex items-center gap-1.5 truncate">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
              <SelectValue placeholder="All Topics" />
            </div>
          </SelectTrigger>
          <SelectContent className="rounded-xl border-zinc-200/90 bg-white/95 backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#090d18]/95">
            <SelectItem value="ALL">All Topics</SelectItem>
            {allTags.map((tag: string) => (
              <SelectItem key={tag} value={tag}>
                {tag}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {hasActiveFilters && onReset && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="h-9 gap-1.5 rounded-xl px-2.5 text-xs font-medium text-zinc-500 hover:bg-zinc-900/[0.05] hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}
