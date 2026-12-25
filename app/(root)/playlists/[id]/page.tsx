import { getCurrentUserData } from "@/modules/auth/actions";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Code2, FolderOpen, Loader2 } from "lucide-react";
import { Suspense } from "react";
import LoadingSpinner from "@/components/loading-spinner";

const PlaylistDetailContent = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const userData = await getCurrentUserData();

  if (!userData) redirect("/");

  const playlist = userData.playlist.find((item: any) => item.id === id);

  if (!playlist) notFound();

  const problems = playlist.problemInPlaylist || [];

  return (
    <main className="min-h-screen pt-28 pb-16">
      <div className="container mx-auto max-w-6xl px-4 space-y-8">
        <Link
          href="/profile"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Profile
        </Link>

        <Card className="relative overflow-hidden border-border/50 bg-background/60 backdrop-blur-xl">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />

          <CardContent className="relative p-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-violet-500/10 p-4 text-violet-500">
                <FolderOpen className="h-8 w-8" />
              </div>

              <div>
                <h1 className="text-3xl font-bold">{playlist.name}</h1>

                <p className="text-muted-foreground">
                  {playlist.description || "Your coding collection"}
                </p>
              </div>
            </div>

            <Badge variant="secondary">{problems.length} Problems</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Problems in this Playlist</CardTitle>
          </CardHeader>

          <CardContent className="space-y-3">
            {problems.length > 0 ? (
              problems.map((item: any) => (
                <Link
                  key={item.id}
                  href={`/problems/${item.problem.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border p-4 transition-colors hover:border-primary/40 hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <Code2 className="h-5 w-5 text-primary" />

                    <span className="font-medium">{item.problem.title}</span>
                  </div>

                  <Badge variant="outline">{item.problem.difficulty}</Badge>
                </Link>
              ))
            ) : (
              <div className="py-10 text-center text-muted-foreground">
                <FolderOpen className="h-10 w-10 mx-auto mb-3" />
                This playlist has no problems yet.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default function PlaylistDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<LoadingSpinner name={"Playlist"} />}>
      <PlaylistDetailContent params={params} />
    </Suspense>
  );
}
