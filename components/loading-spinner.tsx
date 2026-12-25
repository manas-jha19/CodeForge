import { cn } from "@/lib/utils";
import {
  Bookmark,
  Code2,
  Cpu,
  FileCode2,
  FolderKanban,
  Loader2,
  Terminal,
  User,
} from "lucide-react";
import React from "react";

export type LoaderProcess =
  | "default"
  | "problems"
  | "editor"
  | "execution"
  | "profile"
  | "playlists"
  | "admin";

export type LoaderVariant = "page" | "fullscreen" | "panel" | "inline";

interface LoadingSpinnerProps {
  name?: string;
  subtitle?: string;
  process?: LoaderProcess;
  variant?: LoaderVariant;
  className?: string;
}

const PROCESS_CONFIG: Record<
  LoaderProcess,
  {
    icon: React.ComponentType<{ className?: string }>;
    defaultTitle: string;
    defaultSubtitle: string;
  }
> = {
  default: {
    icon: Code2,
    defaultTitle: "Loading",
    defaultSubtitle: "Preparing your workspace...",
  },
  problems: {
    icon: Terminal,
    defaultTitle: "Loading Problems",
    defaultSubtitle: "Fetching challenges and solved status...",
  },
  editor: {
    icon: FileCode2,
    defaultTitle: "Loading Workspace",
    defaultSubtitle: "Initializing editor and test cases...",
  },
  execution: {
    icon: Cpu,
    defaultTitle: "Running on Judge0",
    defaultSubtitle: "Compiling code and evaluating test cases...",
  },
  profile: {
    icon: User,
    defaultTitle: "Loading Profile",
    defaultSubtitle: "Syncing submissions and progress stats...",
  },
  playlists: {
    icon: Bookmark,
    defaultTitle: "Loading Playlists",
    defaultSubtitle: "Fetching your saved problem collections...",
  },
  admin: {
    icon: FolderKanban,
    defaultTitle: "Loading Studio",
    defaultSubtitle: "Preparing problem authoring tools...",
  },
};

const LoadingSpinner = ({
  name,
  subtitle,
  process = "default",
  variant = "page",
  className,
}: LoadingSpinnerProps) => {
  const config = PROCESS_CONFIG[process];
  const Icon = config.icon;

  const title = name ? `Loading ${name}` : config.defaultTitle;
  const description = subtitle ?? config.defaultSubtitle;

  // Compact inline variant (for buttons, small cards, or status rows)
  if (variant === "inline") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "inline-flex items-center gap-2 text-xs font-medium text-muted-foreground",
          className,
        )}
      >
        <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600 dark:text-cyan-400" />
        <span>{title}</span>
      </div>
    );
  }

  const isCompact = variant === "panel";

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex w-full flex-col items-center justify-center px-4 text-center",
        variant === "fullscreen" && "min-h-screen",
        variant === "page" && "min-h-[65vh]",
        variant === "panel" && "h-full min-h-[180px] py-8",
        className,
      )}
    >
      {/* Precision Single-Motion Ring */}
      <div
        className={cn(
          "relative flex items-center justify-center",
          isCompact ? "mb-3.5 size-11" : "mb-5 size-14",
        )}
      >
        {/* Static hairline track */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border border-zinc-200 dark:border-zinc-800"
        />

        {/* Crisp spinning arc */}
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-spin rounded-full border-[1.5px] border-transparent border-t-blue-600 dark:border-t-cyan-400"
        />

        {/* Matte center icon */}
        <div
          className={cn(
            "flex items-center justify-center rounded-full bg-card text-foreground",
            isCompact ? "size-8" : "size-10",
          )}
        >
          <Icon className={cn(isCompact ? "size-4" : "size-[18px]")} />
        </div>
      </div>

      {/* Clean Text Hierarchy */}
      <div className="space-y-1">
        <p
          className={cn(
            "font-heading font-medium tracking-tight text-foreground",
            isCompact ? "text-xs" : "text-sm",
          )}
        >
          {title}
        </p>

        {description && (
          <p className="max-w-xs text-xs text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

export default LoadingSpinner;
