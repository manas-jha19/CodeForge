import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Code2, ListVideo, Target, ArrowUpRight } from "lucide-react";

const ProfileStats = ({ userData }: { userData: any }) => {
  const submissions = userData.submission || [];

  const accepted = submissions.filter(
    (item: any) => String(item.status).toUpperCase() === "ACCEPTED",
  ).length;

  const rate = submissions.length
    ? Math.round((accepted / submissions.length) * 100)
    : 0;

  const stats = [
    {
      title: "Problems Solved",
      value: userData.solvedProblem?.length || 0,
      icon: Trophy,
      color: "text-emerald-500",
      gradient: "from-emerald-500/15 to-transparent",
      glow: "group-hover:shadow-emerald-500/10",
      iconBg: "bg-emerald-500/10",
      description: "Successfully completed",
    },
    {
      title: "Total Submissions",
      value: submissions.length,
      icon: Code2,
      color: "text-blue-500",
      gradient: "from-blue-500/15 to-transparent",
      glow: "group-hover:shadow-blue-500/10",
      iconBg: "bg-blue-500/10",
      description: "Coding attempts",
    },
    {
      title: "My Playlists",
      value: userData.playlist?.length || 0,
      icon: ListVideo,
      color: "text-violet-500",
      gradient: "from-violet-500/15 to-transparent",
      glow: "group-hover:shadow-violet-500/10",
      iconBg: "bg-violet-500/10",
      description: "Personal collections",
    },
    {
      title: "Acceptance Rate",
      value: `${rate}%`,
      icon: Target,
      color: "text-amber-500",
      gradient: "from-amber-500/15 to-transparent",
      glow: "group-hover:shadow-amber-500/10",
      iconBg: "bg-amber-500/10",
      description: `${accepted} accepted submissions`,
      progress: rate,
    },
  ];

  return (
    <section className="space-y-5">
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            Coding Statistics
          </h2>

          <p className="text-sm text-muted-foreground">
            Your coding journey at a glance
          </p>
        </div>

        <div className="hidden rounded-xl border border-border/60 bg-card/60 px-3 py-2 text-xs text-muted-foreground backdrop-blur-md sm:block">
          <span className="mr-1.5 inline-block size-2 rounded-full bg-emerald-500" />
          Live Statistics
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Card
              key={stat.title}
              className={`group relative isolate overflow-hidden rounded-2xl border-border/60 bg-card/60 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${stat.glow}`}
            >
              <div
                className={`absolute inset-0 -z-10 bg-linear-to-br ${stat.gradient}`}
              />

              <CardContent className="space-y-5 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </span>

                  <div
                    className={`rounded-xl p-3 ${stat.iconBg} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className={`size-5 ${stat.color}`} />
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-3xl font-bold tracking-tight tabular-nums">
                      {stat.value}
                    </h3>

                    <p className="mt-1 text-xs text-muted-foreground">
                      {stat.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    className={`mb-1 size-4 ${stat.color} opacity-0 transition-opacity group-hover:opacity-100`}
                  />
                </div>

                {stat.progress !== undefined && (
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-amber-500 to-orange-400 transition-all duration-700"
                      style={{ width: `${stat.progress}%` }}
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default ProfileStats;
