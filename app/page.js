export default function Page() {
  return (
    <div className="mt-30 flex items-center justify-center bg-black">
      <div className="bg-black  w-full p-6 rounded shadow text-center space-y-4">
        <h1 className="text-[50px] font-bold text-pink-600">Profile Manager</h1>

        <div className="space-y-2 mt-30">
          <a href="/create-profile" className="text-white text-[20px] block">
            Create Profile
          </a>
          <a href="/edit-profile" className="text-white text-[20px] block">
            Edit Profile
          </a>
          <a href="/final-profile" className="text-white text-[20px] block">
            View Final Profile
          </a>
        </div>
      </div>
    </div>
  );
}
