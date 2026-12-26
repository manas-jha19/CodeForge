import LoadingSpinner from "@/components/loading-spinner";
import { getCurrentUserData } from "@/modules/auth/actions";
import UserInfoCard from "@/modules/profile/components/user-info-card";
import { redirect } from "next/navigation";
import React, { Suspense } from "react";

const ProfileContent = async () => {
  const profileData = await getCurrentUserData();
  if (!profileData) {
    redirect("/");
  }

  return (
    <main className="relative isolate min-h-screen w-full overflow-x-clip bg-white pb-20 pt-24 text-zinc-900 antialiased dark:bg-[#05070e] dark:text-zinc-100 sm:pt-28">
      {/* Unified CodeForge Ambient Lighting + Soft Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-15rem] h-[26rem] w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600/14 via-cyan-400/10 to-indigo-500/14 blur-[120px] dark:from-blue-600/20 dark:via-cyan-400/12 dark:to-indigo-600/16" />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(113,113,122,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(113,113,122,0.08)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.028)_1px,transparent_1px)]"
          style={{
            maskImage:
              "radial-gradient(ellipse 75% 60% at 50% 0%, #000 0%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 60% at 50% 0%, #000 0%, transparent 85%)",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <UserInfoCard userData={profileData} />
      </div>
    </main>
  );
};

async function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-24 dark:bg-[#05070e]">
          <LoadingSpinner name="Profile" />
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}

export default ProfilePage;
