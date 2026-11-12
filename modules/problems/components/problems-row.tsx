"use client";

import React from "react";
import Link from "next/link";
import { TableCell, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookmarkPlus, CheckCircle2, Circle, Trash2 } from "lucide-react";

import { getDifficultyColor } from "../constant";

// Types
interface Problem {
  id: string;
  title: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  tags: string[];
  solvedBy?: string[];
}

interface ProblemRowProps {
  problem: Problem;
  user?: {
    id?: string;
    role?: string;
  } | null;
  onDelete?: (problemId: string) => void;
  onSave?: (problemId: string) => void;
}

export function ProblemRow({
  problem,
  user,
  onDelete,
  onSave,
}: ProblemRowProps) {
  const isSolved = problem.solvedBy?.includes(user?.id ?? "") ?? false;

  return (
    <TableRow>
      <TableCell>
        <SolvedCheckbox checked={isSolved} />
      </TableCell>

      <TableCell>
        <ProblemTitle id={problem.id} title={problem.title} />
      </TableCell>

      <TableCell>
        <TagsList tags={problem.tags} />
      </TableCell>

      <TableCell>
        <DifficultyBadge difficulty={problem.difficulty} />
      </TableCell>

      <TableCell>
        <ProblemActions
          problemId={problem.id}
          isAdmin={user?.role === "ADMIN"}
          onDelete={onDelete}
          onSave={onSave}
        />
      </TableCell>
    </TableRow>
  );
}

// 1. Solved Checkbox
function SolvedCheckbox({ checked }: { checked: boolean }) {
  return checked ? (
    <CheckCircle2 className="size-5 text-green-500" />
  ) : (
    <Circle className="size-5 text-muted-foreground" />
  );
}

// 2. Problem Title
function ProblemTitle({ id, title }: { id: string; title: string }) {
  return (
    <Link
      href={`/problems/${id}`}
      className="font-medium hover:text-primary hover:underline transition-colors"
    >
      {title}
    </Link>
  );
}

// 3. Tags List
function TagsList({ tags = [] }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.length > 0 ? (
        tags.map((tag) => (
          <Badge key={tag} variant="outline" className="text-xs">
            {tag}
          </Badge>
        ))
      ) : (
        <span className="text-sm text-muted-foreground">No tags</span>
      )}
    </div>
  );
}

// 4. Difficulty Badge
function DifficultyBadge({
  difficulty,
}: {
  difficulty: "EASY" | "MEDIUM" | "HARD";
}) {
  const label = difficulty.charAt(0) + difficulty.slice(1).toLowerCase();

  return <Badge className={getDifficultyColor(difficulty)}>{label}</Badge>;
}

// 5. Problem Actions
function ProblemActions({
  problemId,
  isAdmin,
  onDelete,
  onSave,
}: {
  problemId: string;
  isAdmin: boolean;
  onDelete?: (problemId: string) => void;
  onSave?: (problemId: string) => void;
}) {
  return (
    <div className="flex items-center justify-end gap-2">
      {onSave && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onSave(problemId)}
        >
          <BookmarkPlus className="size-4" />
          Save
        </Button>
      )}

      {isAdmin && onDelete && (
        <Button
          type="button"
          variant="destructive"
          size="icon"
          onClick={() => onDelete(problemId)}
          title="Delete Problem"
        >
          <Trash2 className="size-4" />
        </Button>
      )}
    </div>
  );
}
