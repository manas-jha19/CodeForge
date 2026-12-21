import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ListVideo, FolderOpen } from "lucide-react";
import PlaylistCard from "./playlist-card";

const PlaylistSection = ({ playlists }: { playlists: any[] }) => {
  return (
    <Card className="border-border/50 bg-background/60 backdrop-blur-xl">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              <ListVideo className="size-5 text-violet-500" />
              My Playlists
            </CardTitle>

            <p className="text-sm text-muted-foreground">
              Your personal problem collections
            </p>
          </div>

          <div className="rounded-xl border border-violet-500/20 bg-violet-500/10 p-3">
            <FolderOpen className="size-5 text-violet-500" />
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {playlists.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center space-y-3">
            <FolderOpen className="h-10 w-10 mx-auto text-muted-foreground" />

            <h3 className="font-semibold">No Playlists Created</h3>

            <p className="text-sm text-muted-foreground">
              Create playlists to organize your favorite problems.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PlaylistSection;
