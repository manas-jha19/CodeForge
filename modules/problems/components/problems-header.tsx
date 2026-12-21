"use client";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import React from "react";

const ProblemsHeader = ({ onCreatePlaylist }: any) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Problems</h1>
        <p className="text-muted-foreground">
          Manage and solve coding problems
        </p>
      </div>
      <Button className="gap-2" onClick={onCreatePlaylist}>
        <Plus className="h-4 w-4" />
        Create Playlist
      </Button>
    </div>
  );
};

export default ProblemsHeader;
