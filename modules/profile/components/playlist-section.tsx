import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Folder } from "lucide-react";
import PlaylistCard from "./playlist-card";

const PlaylistSection = ({ playlists = [] }: { playlists: any[] }) => {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-[#0c0f17]">
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800/80">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Playlists
          </h2>
          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            Saved problem sheets
          </p>
        </div>

        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {playlists.length}
        </span>
      </div>

      <div className="p-5">
        {playlists.length > 0 ? (
          <div className="space-y-2.5">
            {playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <Folder className="size-8 text-zinc-300 dark:text-zinc-700" />
            <h3 className="mt-3 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              No playlists yet
            </h3>
            <p className="mt-1 max-w-[200px] text-xs text-zinc-500 dark:text-zinc-400">
              Save problems into playlists from the Problems page.
            </p>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mt-4 h-8 rounded-lg border-zinc-200 text-xs dark:border-zinc-800"
            >
              <Link href="/problems">Browse Problems</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PlaylistSection;
