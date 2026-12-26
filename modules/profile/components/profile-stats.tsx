import { Code2, ListVideo, Target, Trophy } from "lucide-react";

const ProfileStats = ({ userData }: { userData: any }) => {
  const submissions: any[] = userData.submission || [];
  const solvedCount = userData.solvedProblem?.length || 0;
  const playlistCount = userData.playlist?.length || 0;

  const acceptedSubmissions = submissions.filter(
    (item) => String(item.status).toUpperCase() === "ACCEPTED",
  );
  const acceptedCount = acceptedSubmissions.length;
  const acceptanceRate = submissions.length
    ? Math.round((acceptedCount / submissions.length) * 100)
    : 0;

  // Difficulty breakdown from unique accepted problems
  const solvedDifficultyMap = new Map<string, string>();
  acceptedSubmissions.forEach((sub) => {
    if (sub.problemId && sub.problem?.difficulty) {
      solvedDifficultyMap.set(
        sub.problemId,
        String(sub.problem.difficulty).toUpperCase(),
      );
    }
  });

  const difficultyCounts = { EASY: 0, MEDIUM: 0, HARD: 0 };
  solvedDifficultyMap.forEach((diff) => {
    if (diff === "EASY" || diff === "MEDIUM" || diff === "HARD") {
      difficultyCounts[diff] += 1;
    }
  });
  const totalTracked =
    difficultyCounts.EASY + difficultyCounts.MEDIUM + difficultyCounts.HARD;

  // Language usage
  const langCounts: Record<string, number> = {};
  submissions.forEach((sub) => {
    if (!sub.language) return;
    const key = String(sub.language);
    langCounts[key] = (langCounts[key] || 0) + 1;
  });
  const topLanguages = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  // 26-week (6-month) flat GitHub-style calendar
  const dailyCounts = new Map<string, number>();
  submissions.forEach((sub) => {
    const key = new Date(sub.createdAt).toISOString().slice(0, 10);
    dailyCounts.set(key, (dailyCounts.get(key) || 0) + 1);
  });

  const today = new Date();
  const totalWeeks = 26;
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - (totalWeeks * 7 - 1));
  startDate.setDate(startDate.getDate() - startDate.getDay());

  const weeks = Array.from({ length: totalWeeks }, (_, wIdx) =>
    Array.from({ length: 7 }, (_, dIdx) => {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + wIdx * 7 + dIdx);
      const key = d.toISOString().slice(0, 10);
      return {
        key,
        date: d,
        count: d > today ? -1 : dailyCounts.get(key) || 0,
      };
    }),
  );

  const monthLabels = weeks.map((week, idx) => {
    const first = week[0].date;
    const prev = idx > 0 ? weeks[idx - 1][0].date : null;
    if (!prev || first.getMonth() !== prev.getMonth()) {
      return first.toLocaleDateString("en-IN", { month: "short" });
    }
    return "";
  });

  const recentTotal = weeks
    .flat()
    .reduce((sum, d) => (d.count > 0 ? sum + d.count : sum), 0);
  const activeDays = weeks.flat().filter((d) => d.count > 0).length;

  const getCellColor = (count: number) => {
    if (count < 0) return "bg-transparent";
    if (count === 0) return "bg-zinc-200/80 dark:bg-zinc-800/80";
    if (count === 1) return "bg-emerald-300 dark:bg-emerald-900";
    if (count <= 3) return "bg-emerald-500 dark:bg-emerald-700";
    return "bg-emerald-600 dark:bg-emerald-500";
  };

  const kpis = [
    {
      label: "Problems Solved",
      value: solvedCount,
      sub: "Total completed",
      icon: Trophy,
    },
    {
      label: "Submissions",
      value: submissions.length,
      sub: `${acceptedCount} accepted`,
      icon: Code2,
    },
    {
      label: "Acceptance Rate",
      value: `${acceptanceRate}%`,
      sub: submissions.length ? "Based on all runs" : "No runs yet",
      icon: Target,
    },
    {
      label: "Playlists",
      value: playlistCount,
      sub: "Saved collections",
      icon: ListVideo,
    },
  ];

  const difficulties = [
    {
      label: "Easy",
      count: difficultyCounts.EASY,
      bar: "bg-emerald-500",
      text: "text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Medium",
      count: difficultyCounts.MEDIUM,
      bar: "bg-amber-500",
      text: "text-amber-600 dark:text-amber-400",
    },
    {
      label: "Hard",
      count: difficultyCounts.HARD,
      bar: "bg-rose-500",
      text: "text-rose-600 dark:text-rose-400",
    },
  ];

  return (
    <section className="space-y-4">
      {/* 4 Clean KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800/80 dark:bg-[#0c0f17] sm:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {item.label}
                </span>
                <Icon className="size-4 text-zinc-400 dark:text-zinc-500" />
              </div>

              <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                {item.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* Difficulty + Activity Row */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Difficulty Breakdown */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-[#0c0f17] lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Difficulty Breakdown
            </h2>
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {solvedCount} solved
            </span>
          </div>

          <div className="mt-5 space-y-3.5">
            {difficulties.map((d) => {
              const pct =
                totalTracked > 0
                  ? Math.round((d.count / totalTracked) * 100)
                  : 0;
              return (
                <div key={d.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-medium ${d.text}`}>{d.label}</span>
                    <span className="font-mono text-zinc-600 dark:text-zinc-400">
                      {d.count}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className={`h-full rounded-full ${d.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 6-Month Activity Calendar */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800/80 dark:bg-[#0c0f17] lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {recentTotal} {recentTotal === 1 ? "submission" : "submissions"}
              </h2>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                in the last 6 months · {activeDays} active{" "}
                {activeDays === 1 ? "day" : "days"}
              </span>
            </div>

            <div className="flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              <span className="mr-0.5">Less</span>
              <span className="size-2.5 rounded-[2px] bg-zinc-200/80 dark:bg-zinc-800/80" />
              <span className="size-2.5 rounded-[2px] bg-emerald-300 dark:bg-emerald-900" />
              <span className="size-2.5 rounded-[2px] bg-emerald-500 dark:bg-emerald-700" />
              <span className="size-2.5 rounded-[2px] bg-emerald-600 dark:bg-emerald-500" />
              <span className="ml-0.5">More</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="inline-flex flex-col gap-1.5">
              {/* Month labels */}
              <div className="flex gap-1 pl-7">
                {monthLabels.map((label, idx) => (
                  <span
                    key={idx}
                    className="w-[11px] text-[10px] text-zinc-400 dark:text-zinc-500"
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                {/* Weekday labels */}
                <div className="grid grid-rows-7 gap-1 text-[10px] leading-[11px] text-zinc-400 dark:text-zinc-500">
                  <span />
                  <span>Mon</span>
                  <span />
                  <span>Wed</span>
                  <span />
                  <span>Fri</span>
                  <span />
                </div>

                {/* Weeks */}
                <div className="flex gap-1">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-1">
                      {week.map((day) => (
                        <div
                          key={day.key}
                          title={
                            day.count >= 0
                              ? `${day.key}: ${day.count} ${day.count === 1 ? "submission" : "submissions"}`
                              : undefined
                          }
                          className={`size-[11px] rounded-[2px] ${getCellColor(day.count)}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800/80">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Languages
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              {topLanguages.length > 0 ? (
                topLanguages.map(([lang, count]) => (
                  <span
                    key={lang}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {lang}
                    <span className="text-zinc-400 dark:text-zinc-500">
                      {count}
                    </span>
                  </span>
                ))
              ) : (
                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                  No submissions yet
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileStats;
