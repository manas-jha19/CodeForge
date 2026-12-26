import React from "react";
import ProfileHeader from "./profile-header";
import ProfileStats from "./profile-stats";
import SubmissionHistory from "./submission-history";
import PlaylistSection from "./playlist-section";

const UserInfoCard = ({ userData }: { userData: any }) => {
  return (
    <div className="space-y-6">
      <ProfileHeader userData={userData} />
      <ProfileStats userData={userData} />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <SubmissionHistory submissions={userData.submission || []} />
        </div>
        <div className="lg:col-span-4">
          <PlaylistSection playlists={userData.playlist || []} />
        </div>
      </div>
    </div>
  );
};

export default UserInfoCard;
