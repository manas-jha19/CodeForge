"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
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
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add to Playlist</DialogTitle>
          <DialogDescription>
            Choose a playlist to add this problem to
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-75 w-full pr-4">
          {playlists.length > 0 ? (
            <div className="space-y-3">
              {playlists.map((playlist) => (
                <div
                  key={playlist.id}
                  className="flex items-center justify-between gap-3 rounded-lg border p-3"
                >
                  <div className="min-w-0">
                    <h3 className="truncate font-medium">{playlist.name}</h3>
                    {playlist.description && (
                      <p className="truncate text-sm text-muted-foreground">
                        {playlist.description}
                      </p>
                    )}
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleAddToPlaylists(playlist.id)}
                    disabled={isLoading}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Add
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-4 text-center text-muted-foreground">
              <p>No playlists found. Create one first!</p>
              <Button className="mt-2" variant="outline" onClick={onClose}>
                Create Playlist
              </Button>
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default AddToPlaylistModal;
