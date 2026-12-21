"use client";
import React from "react";
import ProblemsHeader from "./problems-header";
import { useProblemFilters } from "../hooks/use-problem-filters";
import { ProblemsFilters } from "./problems-filters";
import { Card, CardContent } from "@/components/ui/card";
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

const ProblemsTable = ({ problems = [], user }: any) => {
  const filters = useProblemFilters(problems);
  const pagination = usePagination(filters.filteredProblems);
  const playlist = usePlaylistAction();

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 p-6">
      <ProblemsHeader onCreatePlaylist={playlist.openCreateModal} />
      <ProblemsFilters
        search={filters.search}
        onSearchChange={filters.setSearch}
        difficulty={filters.difficulty}
        onDifficultyChange={filters.setDifficulty}
        selectedTag={filters.selectedTag}
        onTagChange={filters.setSelectedTag}
        allTags={filters.allTags}
      />
      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-25">Solved</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Tags</TableHead>
                <TableHead className="w-30">Difficulty</TableHead>
                <TableHead className="w-50">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pagination.paginationItems.length > 0 ? (
                pagination.paginationItems.map((problem) => (
                  <ProblemRow
                    key={problem.id}
                    problem={problem}
                    user={user}
                    onDelete={() => {}}
                    onSave={playlist.openAddToPlaylist}
                  />
                ))
              ) : (
                <ProblemEmpty />
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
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
