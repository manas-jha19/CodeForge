import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Mail, Plus } from "lucide-react";

const ProfileHeader = ({ userData }: { userData: any }) => {
  const fullName =
    `${userData.firstName || ""} ${userData.lastName || ""}`.trim() ||
    "CodeForge User";

  const isAdmin = userData.role === "ADMIN";

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/80 dark:bg-[#0c0f17]">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        {/* Left: Avatar + Info */}
        <div className="flex items-center gap-4">
          <Avatar className="size-16 border border-zinc-200 dark:border-zinc-800 sm:size-20">
            <AvatarImage src={userData.imageUrl || ""} alt={fullName} />
            <AvatarFallback className="bg-zinc-100 text-xl font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              {fullName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
                {fullName}
              </h1>

              {isAdmin && (
                <Badge
                  variant="outline"
                  className="rounded-md border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[11px] font-medium text-blue-600 dark:text-blue-400"
                >
                  Admin
                </Badge>
              )}
            </div>

            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              @{userData.username}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <Mail className="size-3.5" />
                <span className="break-all">{userData.email}</span>
              </span>

              <span className="flex items-center gap-1.5">
                <Calendar className="size-3.5" />
                Joined{" "}
                {new Date(userData.createdAt).toLocaleDateString("en-IN", {
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
          <Button
            asChild
            size="sm"
            className="h-9 rounded-lg bg-blue-600 px-4 text-xs font-medium text-white hover:bg-blue-700"
          >
            <Link href="/problems">Practice Problems</Link>
          </Button>

          {isAdmin && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-9 gap-1.5 rounded-lg border-zinc-200 bg-transparent px-3.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800/60"
            >
              <Link href="/create-problem">
                <Plus className="size-3.5" />
                Create Problem
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
