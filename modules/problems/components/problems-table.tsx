"use client";

import React, { useMemo } from "react";
import ProblemsHeader from "./problems-header";
import { useProblemFilters } from "../hooks/use-problem-filters";
import { ProblemsFilters } from "./problems-filters";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { usePagination } from "../hooks/use-pagination";
import { ProblemRow } from "./problems-row";
import { ProblemEmpty } from "./problems-empty";
import { ProblemsPagination } from "./problems-pagination";
import { usePlaylistAction } from "@/modules/playlists/use-playlist-action";
import CreatePlaylistModal from "@/modules/playlists/components/create-playlist";
import AddToPlaylistModal from "@/modules/playlists/components/add-to-playlist";
import { useRouter } from "next/navigation";
import { deleteProblem } from "@/modules/actions";
import { toast } from "sonner";

const ProblemsTable = ({ problems = [], user }: any) => {
  const filters = useProblemFilters(problems);
  const pagination = usePagination(filters.filteredProblems);
  const playlist = usePlaylistAction();

  // Live progress metrics computed directly from database rows
  const stats = useMemo(() => {
    const summary = {
      total: problems.length,
      solved: 0,
      easy: { total: 0, solved: 0 },
      medium: { total: 0, solved: 0 },
      hard: { total: 0, solved: 0 },
    };

    for (const p of problems) {
      const isSolved = (p.solvedBy?.length ?? 0) > 0;
      if (isSolved) summary.solved += 1;

      if (p.difficulty === "EASY") {
        summary.easy.total += 1;
        if (isSolved) summary.easy.solved += 1;
      } else if (p.difficulty === "MEDIUM") {
        summary.medium.total += 1;
        if (isSolved) summary.medium.solved += 1;
      } else if (p.difficulty === "HARD") {
        summary.hard.total += 1;
        if (isSolved) summary.hard.solved += 1;
      }
    }

    return summary;
  }, [problems]);

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.difficulty !== "ALL" ||
    filters.selectedTag !== "ALL";

  const handleResetFilters = () => {
    filters.setSearch("");
    filters.setDifficulty("ALL");
    filters.setSelectedTag("ALL");
  };

  const handleToggleDifficulty = (diff: string) => {
    filters.setDifficulty(filters.difficulty === diff ? "ALL" : diff);
  };

  const handleToggleTag = (tag: string) => {
    filters.setSelectedTag(filters.selectedTag === tag ? "ALL" : tag);
  };

  const router = useRouter();
  const handleDelete = async (problemId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this problem?",
    );
    if (!confirmed) return;
    const res = await deleteProblem(problemId);
    if (res.success) {
      toast.success("Problem Deleted successfully !");
      router.refresh();
    } else {
      toast.error(res.error || "Failed to Delete problem");
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-5 px-4 sm:px-6">
      <ProblemsHeader
        onCreatePlaylist={playlist.openCreateModal}
        stats={stats}
        activeDifficulty={filters.difficulty}
        onSelectDifficulty={handleToggleDifficulty}
      />

      <ProblemsFilters
        search={filters.search}
        onSearchChange={filters.setSearch}
        difficulty={filters.difficulty}
        onDifficultyChange={filters.setDifficulty}
        selectedTag={filters.selectedTag}
        onTagChange={filters.setSelectedTag}
        allTags={filters.allTags}
        hasActiveFilters={hasActiveFilters}
        onReset={handleResetFilters}
        filteredCount={filters.filteredProblems.length}
        totalCount={problems.length}
      />

      {/* Frosted Glass Table Card (Matches Navbar Optical Recipe) */}
      <div className="relative overflow-hidden rounded-2xl border border-zinc-200/85 bg-white/80 ring-1 ring-zinc-950/4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_36px_-14px_rgba(15,23,42,0.09)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-[#070b14]/78 dark:ring-white/2 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_-16px_rgba(0,0,0,0.75)]">
        {/* Signature Top 1px Specular Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-blue-500/35 to-transparent dark:via-cyan-400/45"
        />

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-zinc-200/80 bg-zinc-50/70 hover:bg-zinc-50/70 dark:border-white/[0.07] dark:bg-white/2 dark:hover:bg-white/2">
                <TableHead className="h-11 w-17 pl-5 text-center text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                  Status
                </TableHead>
                <TableHead className="h-11 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                  Problem
                </TableHead>
                <TableHead className="h-11 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                  Topics
                </TableHead>
                <TableHead className="h-11 w-31 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                  Difficulty
                </TableHead>
                <TableHead className="h-11 w-34 pr-5 text-right text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {pagination.paginationItems.length > 0 ? (
                pagination.paginationItems.map((problem: any, idx: number) => (
                  <ProblemRow
                    key={problem.id}
                    problem={problem}
                    rowNumber={pagination.displayRange.start + idx}
                    user={user}
                    onDelete={handleDelete}
                    onSave={playlist.openAddToPlaylist}
                    onTagClick={handleToggleTag}
                    activeTag={filters.selectedTag}
                  />
                ))
              ) : (
                <ProblemEmpty
                  onReset={hasActiveFilters ? handleResetFilters : undefined}
                />
              )}
            </TableBody>
          </Table>
        </div>

        {/* Integrated Glass Footer Pagination */}
        {pagination.showPagination && (
          <ProblemsPagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            displayRange={pagination.displayRange}
            canGoPrev={pagination.canGoPrev}
            canGoNext={pagination.canGoNext}
            onPrevious={pagination.goToPrevPage}
            onNext={pagination.goToNextPage}
          />
        )}
      </div>

      <CreatePlaylistModal
        isOpen={playlist.isCreateModalOpen}
        onClose={playlist.closeCreateModal}
        onSubmit={playlist.handleCreatePlaylist}
      />

      <AddToPlaylistModal
        isOpen={playlist.isAddToPlaylistModalOpen}
        onClose={playlist.closeAddToPlaylistModal}
        onSubmit={playlist.handleAddPlaylist}
        problemId={playlist.selectedProblemId}
      />
    </div>
  );
};

export default ProblemsTable;
