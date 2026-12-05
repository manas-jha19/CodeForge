import { Suspense } from "react";
import { getCurrentUserData } from "../../modules/auth/actions";
import { UserRole } from "@/generated/prisma/enums";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggler";
import { CreateProblemForm } from "@/modules/problems/components/create-problem-form";

const CreateProblemContent = async () => {
  const user = await getCurrentUserData();

  if (user?.role !== UserRole.ADMIN) {
    redirect("/");
  }

  return (
    <section className="flex flex-col items-center justify-center w-full max-w-5xl mx-auto px-4 py-6 gap-6">
      <div className="flex flex-row justify-between items-center w-full gap-4">
        <Link href="/">
          <Button variant="outline" size="icon" aria-label="Back to home">
            <ArrowLeft className="size-4" />
          </Button>
        </Link>

        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Create a <span className="text-blue-500">Problem</span>
          </h1>
          {user?.firstName && (
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Welcome back, {user.firstName}
            </p>
          )}
        </div>

        <ModeToggle />
      </div>

      <div className="w-full">
        <CreateProblemForm />
      </div>
    </section>
  );
};

const CreateProblemPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[50vh] text-sm text-zinc-500 dark:text-zinc-400">
          <Loader2 className="size-4 animate-spin" />
          Loading problem form...
        </div>
      }
    >
      <CreateProblemContent />
    </Suspense>
  );
};

export default CreateProblemPage;
