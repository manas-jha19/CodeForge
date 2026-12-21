import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays, Mail, ShieldCheck, Sparkles } from "lucide-react";

const ProfileHeader = ({ userData }: { userData: any }) => {
  const fullName =
    `${userData.firstName || ""} ${userData.lastName || ""}`.trim() ||
    "CodeForge User";

  return (
    <Card className="group relative isolate overflow-hidden rounded-3xl border border-border/60 bg-card/70 shadow-lg shadow-primary/[0.03] backdrop-blur-2xl">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 bg-linear-to-br from-blue-500/[0.09] via-transparent to-violet-500/[0.12]" />

      <div className="absolute -right-24 -top-32 -z-10 size-80 rounded-full bg-violet-500/10 blur-[100px]" />

      <div className="absolute -bottom-32 -left-20 -z-10 size-72 rounded-full bg-blue-500/10 blur-[100px]" />

      <CardContent className="relative p-6 sm:p-9 lg:p-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {/* Avatar */}
          <div className="relative shrink-0">
            <div className="absolute -inset-1 rounded-full bg-linear-to-br from-blue-500 via-violet-500 to-pink-500 opacity-80 blur-[2px]" />

            <Avatar className="relative size-24 border-[3px] border-background shadow-xl sm:size-28">
              <AvatarImage src={userData.imageUrl || ""} alt={fullName} />
              <AvatarFallback className="bg-primary/10 text-3xl font-bold">
                {fullName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="absolute bottom-1 right-1 size-5 rounded-full border-[3px] border-background bg-emerald-500" />
          </div>

          {/* User information */}
          <div className="min-w-0 flex-1 space-y-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
                  {fullName}
                </h1>

                <Badge
                  variant="outline"
                  className="gap-1.5 border-primary/20 bg-primary/10 px-2.5 py-1 text-primary"
                >
                  <ShieldCheck className="size-3.5" />
                  {userData.role}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground">
                  @{userData.username}
                </span>

                <span className="text-muted-foreground/40">•</span>

                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Sparkles className="size-3.5 text-violet-500" />
                  CodeForge Developer
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="rounded-lg bg-primary/10 p-1.5">
                  <Mail className="size-3.5 text-primary" />
                </div>
                <span className="break-all">{userData.email}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="rounded-lg bg-violet-500/10 p-1.5">
                  <CalendarDays className="size-3.5 text-violet-500" />
                </div>
                Joined{" "}
                {new Date(userData.createdAt).toLocaleDateString("en-IN", {
                  month: "short",
                  year: "numeric",
                })}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileHeader;
