"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useProfile } from "../context/profile";

export default function CreateProfile() {
  const router = useRouter();
  const { setProfile } = useProfile();

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: ""
  });

  const submit = (e) => {
    e.preventDefault();
    setProfile(form);
    router.push("/edit-profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="bg-blue-900 w-[800px] h-[600px] p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Create Profile</h1>

        <form onSubmit={submit} className="mt-30 space-y-8">
          <input
            className="w-full border p-2 rounded"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Age"
            type="number"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
