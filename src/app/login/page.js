"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handlesubmit(e) {
    e.preventDefault();
    await signIn("credentials", {
      email,
      password,
      callbackUrl: "/dashboard",
    });
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
          Welcome Back
        </h1>

        <form onSubmit={handlesubmit} className="flex flex-col gap-5">

          <div className="flex flex-col gap-2">
            <label className="text-gray-600 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className=" text-black font-bold  border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-600 font-medium">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="text-black font-bold border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-black text-white py-3 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
          >
            Login
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <a href="/signin" className="text-black font-medium hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </main>
  );
}
