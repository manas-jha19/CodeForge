import LoadingSpinner from "@/components/loading-spinner";
import { getCurrentUserData } from "@/modules/auth/actions";
import SubmissionHistory from "@/modules/problems/components/submission-history";
import UserInfoCard from "@/modules/profile/components/user-info-card";
import { redirect } from "next/navigation";
import React, { Suspense } from "react";

const ProfileContent = async () => {
  const profileData = await getCurrentUserData();
  if (!profileData) {
    redirect("/");
  }
  return (
    <div className="min-h-screen py-32">
      <div className="container mx-auto px-4 max-w-7xl">
        <UserInfoCard userData={profileData} />
      </div>
    </div>
  );
};

async function ProfilePage() {
  return (
    <Suspense fallback={<LoadingSpinner name="Profile" />}>
      <ProfileContent />
    </Suspense>
  );
}

export default ProfilePage;
