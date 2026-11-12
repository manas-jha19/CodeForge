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

const ProblemsTable = ({ problems = [], user }: any) => {
  const filters = useProblemFilters(problems);
  const pagination = usePagination(filters.filteredProblems);
  return (
    <div className="w-full max-w-7xl mx-auto space-y-8 p-6">
      <ProblemsHeader onCreatePlaylist={() => {}} />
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
                    onSave={() => {}}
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
    </div>
  );
};

export default ProblemsTable;
