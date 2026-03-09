"use client";

import { useProfile } from "../context/profile";

export default function FinalProfile() {
  const { profile } = useProfile();

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="bg-blue-900 w-[800px] h-[600px] p-6 rounded-lg shadow text-center">
        <h1 className="text-2xl font-bold mb-4">Final Profile</h1>

        <div className="space-y-4 mt-20 text-lg">
          <p>
            <span className="font-semibold">Name:</span> {profile.name}
          </p>
          <p>
            <span className="font-semibold">Email:</span> {profile.email}
          </p>
          <p>
            <span className="font-semibold">Age:</span> {profile.age}
          </p>
        </div>
      </div>
    </div>
  );
}
