import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, FolderOpen, ListChecks, Sparkles } from "lucide-react";

const PlaylistCard = ({ playlist }: { playlist: any }) => {
  const problemCount = playlist.problemInPlaylist?.length || 0;

  return (
    <Link
      href={`/playlists/${playlist.id}`}
      className="group block h-full outline-none"
    >
      <Card className="relative isolate h-full overflow-hidden rounded-2xl border-border/60 bg-card/60 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-500/8 group-focus-visible:ring-2 group-focus-visible:ring-primary">
        {/* Background Glow */}
        <div className="pointer-events-none absolute -right-12 -top-12 -z-10 size-40 rounded-full bg-violet-500/10 blur-3xl transition-all duration-500 group-hover:bg-violet-500/20" />

        <CardContent className="flex h-full flex-col gap-6 p-5 sm:p-6">
          {/* Icon and Arrow */}
          <div className="flex items-center justify-between">
            <div className="rounded-2xl border border-violet-500/10 bg-linear-to-br from-violet-500/15 to-blue-500/10 p-3.5 text-violet-500 transition-transform duration-300 group-hover:scale-110">
              <FolderOpen className="size-6" />
            </div>

            <div className="rounded-full border border-border/60 p-2 transition-all duration-300 group-hover:border-violet-500/30 group-hover:bg-violet-500/10 group-hover:text-violet-500">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </div>

          {/* Playlist Details */}
          <div className="flex-1 space-y-2">
            <h3 className="line-clamp-1 text-base font-bold tracking-tight">
              {playlist.name}
            </h3>

            <p className="line-clamp-2 min-h-10 text-sm leading-relaxed text-muted-foreground">
              {playlist.description || "Your personal coding collection"}
            </p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-2 border-t border-border/50 pt-4">
            <Badge
              variant="secondary"
              className="gap-1.5 rounded-lg bg-violet-500/10 text-violet-500 hover:bg-violet-500/15"
            >
              <ListChecks className="size-3.5" />
              {problemCount} Problems
            </Badge>

            <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors group-hover:text-violet-500">
              Open Playlist
              <Sparkles className="size-3" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default PlaylistCard;
