import { Result } from "pg";
import { useState } from "react";
import { toast } from "sonner";

export function usePlaylistAction() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAddToPlaylistModalOpen, setIsAddToPlaylistModalOpen] =
    useState(false);
  const [selectedProblemId, setSelectedProblemId] = useState(null);

  const handleCreatePlaylist = async (data: any) => {
    try {
      const response = await fetch("/api/playlist", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          description: data.description,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsCreateModalOpen(false);
        toast.success("Create Playlist successfully");
        return true;
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error("Error creating playlist", error);
      toast.error(error.message || "Failed to create playlist");
      return false;
    }
  };

  const handleAddPlaylist = async (problemId, playlistId) => {
    try {
      const response = await fetch("/api/playlist/add-problem", {
        method: "POST",
        headers: { "Content-type": "Application/json" },
        body: JSON.stringify({ problemId, playlistId }),
      });

      const result = await response.json();
      if (result.success) {
        (setIsAddToPlaylistModalOpen(false),
          toast.success("Problem added successfully !"));
        return true;
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error("Error problem add to playlist");
      toast.error(error.message || "Failed to add problem in playlist");
      return false;
    }
  };

  const openAddToPlaylist = (problemId: any) => {
    setSelectedProblemId(problemId);
    setIsAddToPlaylistModalOpen(true);
  };

  return {
    isCreateModalOpen,
    openCreateModal: () => setIsCreateModalOpen(true),
    closeCreateModal: () => setIsCreateModalOpen(false),
    handleCreatePlaylist,

    //add to playlist modal
    isAddToPlaylistModalOpen,
    selectedProblemId,
    openAddToPlaylist,
    closeAddToPlaylistModal: () => setIsAddToPlaylistModalOpen(false),
    handleAddPlaylist,
  };
}
