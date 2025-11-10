"use client";

import { useSession } from "next-auth/react";

export default function Dashboard() {
  const { data: session } = useSession();

  if (!session)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 text-red-500 text-xl font-semibold">
        User Not Logged In
      </div>
    );

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-xl w-full bg-white p-10 rounded-3xl shadow-lg border border-gray-200 text-center">

        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Welcome to <span className="text-black">AmanVerse</span>
        </h1>

        <p className="text-gray-600 mt-3 text-lg">
          You’re logged in as:
        </p>

        <div className="mt-6 bg-gray-100 rounded-2xl p-5 text-left shadow-inner">
          <p className="text-gray-800 text-lg font-semibold">
            👤 {session.user?.name}
          </p>
          <p className="text-gray-600 mt-1">
            📧 {session.user?.email}
          </p>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Explore. Build. Upgrade. Your journey continues.
        </p>
      </div>
    </main>
  );
}
