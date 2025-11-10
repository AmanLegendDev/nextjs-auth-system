"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function SignUp() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  async function handleSignup(e) {
    e.preventDefault();

    const res = await fetch("/api/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      return;
    }

    alert("Signup successful ✅");
    router.push("/login");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">
          Create Your Account
        </h1>

        <form className="flex flex-col gap-5" onSubmit={handleSignup}>
          <div className="flex flex-col gap-2">
            <label className="text-gray-600 font-medium">Name</label>
            <input
              placeholder="Your full name"
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="text-black font-bold border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-600 font-medium">Email</label>
            <input
              placeholder="Your email address"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="text-black font-bold border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-600 font-medium">Password</label>
            <input
              placeholder="Create a password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className=" font-bold border p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition text-black"
              required
            />
          </div>

          <button
            className="bg-black text-white py-3 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
            type="submit"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 flex flex-col gap-3">
          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="w-full border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition text-black font-bold"
          >
            Continue with Google
          </button>

          <button
            onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
            className="w-full border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition text-black font-bold"
          >
            Continue with GitHub
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-black font-medium hover:underline">
            Login here
          </a>
        </p>
      </div>
    </main>
  );
}
