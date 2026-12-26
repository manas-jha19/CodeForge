import Link from "next/link";
import { ArrowUpRight, Folder } from "lucide-react";

const PlaylistCard = ({ playlist }: { playlist: any }) => {
  const problemCount = playlist.problemInPlaylist?.length || 0;

  return (
    <Link
      href={`/playlists/${playlist.id}`}
      className="group flex items-start justify-between gap-3 rounded-lg border border-zinc-200 bg-zinc-50/50 p-3.5 transition-colors hover:border-zinc-300 hover:bg-zinc-100/70 dark:border-zinc-800/80 dark:bg-zinc-900/40 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
    >
      <div className="flex min-w-0 items-start gap-3">
        <Folder className="mt-0.5 size-4 shrink-0 text-zinc-400 group-hover:text-blue-500 dark:text-zinc-500 dark:group-hover:text-blue-400" />
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {playlist.name}
          </h3>
          {playlist.description && (
            <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500 dark:text-zinc-400">
              {playlist.description}
            </p>
          )}
          <p className="mt-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {problemCount} {problemCount === 1 ? "problem" : "problems"}
          </p>
        </div>
      </div>

      <ArrowUpRight className="size-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-200" />
    </Link>
  );
};

export default PlaylistCard;
