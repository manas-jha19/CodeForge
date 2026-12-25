"use client";

import { useState } from "react";
import { toast } from "sonner";

interface CreatePlaylistInput {
  name: string;
  description?: string;
}

export function usePlaylistAction() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAddToPlaylistModalOpen, setIsAddToPlaylistModalOpen] =
    useState(false);
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(
    null,
  );

  const handleCreatePlaylist = async (data: CreatePlaylistInput) => {
    try {
      const response = await fetch("/api/playlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          description: data.description,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsCreateModalOpen(false);
        toast.success("Playlist created successfully!");
        return true;
      } else {
        throw new Error(result.error || "Failed to create playlist");
      }
    } catch (error) {
      console.error("Error creating playlist:", error);
      const message =
        error instanceof Error ? error.message : "Failed to create playlist";
      toast.error(message);
      return false;
    }
  };

  const handleAddPlaylist = async (problemId: string, playlistId: string) => {
    try {
      const response = await fetch("/api/playlist/add-problem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ problemId, playlistId }),
      });

      const result = await response.json();
      if (result.success) {
        setIsAddToPlaylistModalOpen(false);
        toast.success("Problem added successfully!");
        return true;
      } else {
        throw new Error(result.error || "Failed to add problem to playlist");
      }
    } catch (error) {
      console.error("Error adding problem to playlist:", error);
      const message =
        error instanceof Error
          ? error.message
          : "Failed to add problem to playlist";
      toast.error(message);
      return false;
    }
  };

  const openAddToPlaylist = (problemId: string) => {
    setSelectedProblemId(problemId);
    setIsAddToPlaylistModalOpen(true);
  };

  return {
    isCreateModalOpen,
    openCreateModal: () => setIsCreateModalOpen(true),
    closeCreateModal: () => setIsCreateModalOpen(false),
    handleCreatePlaylist,

    isAddToPlaylistModalOpen,
    selectedProblemId,
    openAddToPlaylist,
    closeAddToPlaylistModal: () => setIsAddToPlaylistModalOpen(false),
    handleAddPlaylist,
  };
}
