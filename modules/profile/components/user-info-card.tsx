import React from "react";
import ProfileHeader from "./profile-header";
import ProfileStats from "./profile-stats";
import SubmissionHistory from "./submission-history";
import PlaylistSection from "./playlist-section";

const UserInfoCard = ({ userData }: { userData: any }) => {
  return (
    <div className="space-y-8 sm:space-y-10">
      {/* User Information */}
      <ProfileHeader userData={userData} />

      {/* Coding Statistics */}
      <ProfileStats userData={userData} />

      {/* Submission History */}
      <SubmissionHistory submissions={userData.submission} />

      {/* User Playlists */}
      <PlaylistSection playlists={userData.playlist} />
    </div>
  );
};

export default UserInfoCard;
