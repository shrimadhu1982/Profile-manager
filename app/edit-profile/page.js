"use client";

import { useProfile } from "../context/profile";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function EditProfile() {
  const router = useRouter();
  const { profile, setProfile } = useProfile();

  
  const [form, setForm] = useState(profile);

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveChanges = () => {
    setProfile(form);
    router.push("/final-profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="bg-blue-900 w-[800px] h-[600px] p-6 rounded-lg shadow">

        <h1 className="text-2xl font-bold mb-4 text-center">Edit Profile</h1>

        <div className="space-y-8 mt-20">
          <input
            name="name"
            className="w-full border p-2 rounded"
            value={form.name}
            onChange={update}
            placeholder="Name"
          />

          <input
            name="email"
            className="w-full border p-2 rounded"
            value={form.email}
            onChange={update}
            placeholder="Email"
          />

          <input
            name="age"
            type="number"
            className="w-full border p-2 rounded"
            value={form.age}
            onChange={update}
            placeholder="Age"
          />

          <button
            onClick={saveChanges}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  );
}
