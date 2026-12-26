"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Playlist } from "@/lib/types";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface AddToPlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (problemId: string, playlistId: string) => Promise<boolean> | void;
  problemId: string | null;
}

const AddToPlaylistModal = ({
  isOpen,
  onClose,
  onSubmit,
  problemId,
}: AddToPlaylistModalProps) => {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const loadPlaylist = async () => {
      try {
        const response = await fetch("/api/playlist");
        const data = await response.json();

        if (data.success) {
          setPlaylists(data.playlists ?? []);
        } else {
          throw new Error(data.error || "Failed to load playlists");
        }
      } catch (error) {
        console.error("Error loading playlists:", error);
        toast.error("Failed to load playlists");
      }
    };

    loadPlaylist();
  }, [isOpen]);

  const handleAddToPlaylists = async (playlistId: string) => {
    if (!problemId) return;

    try {
      setIsLoading(true);
      await onSubmit(problemId, playlistId);
      onClose();
    } catch (error) {
      console.error("Error adding to playlist:", error);
      toast.error("Failed to add problem to playlist");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[calc(100%-2rem)] overflow-hidden rounded-2xl border border-zinc-200 bg-white sm:max-w-md dark:border-white/10 dark:bg-[#0c0f17]">
        <DialogHeader>
          <DialogTitle>Add to Playlist</DialogTitle>
          <DialogDescription>
            Choose a playlist to add this problem to.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
          {playlists.length > 0 ? (
            playlists.map((playlist) => (
              <div
                key={playlist.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200/90 bg-zinc-50/70 p-3 dark:border-white/8 dark:bg-white/3"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {playlist.name}
                  </h3>
                  {playlist.description && (
                    <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                      {playlist.description}
                    </p>
                  )}
                </div>

                <Button
                  size="sm"
                  className="shrink-0 rounded-lg"
                  onClick={() => handleAddToPlaylists(playlist.id)}
                  disabled={isLoading}
                >
                  <Plus className="mr-1 h-3.5 w-3.5" />
                  Add
                </Button>
              </div>
            ))
          ) : (
            <div className="py-6 text-center text-sm text-muted-foreground">
              <p>No playlists found. Create one first!</p>
              <Button className="mt-3" variant="outline" onClick={onClose}>
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddToPlaylistModal;
