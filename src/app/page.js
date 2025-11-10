import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center py-6 px-10 bg-white shadow-sm">
        <h1 className="text-3xl font-bold text-black">AmanAuth</h1>

        <div className="flex gap-6 text-lg font-medium">
          <Link href="/login" className="hover:text-blue-600 transition">
            Login
          </Link>
          <Link href="/signin" className="hover:text-blue-600 transition">
            Sign In
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center flex-1 text-center px-5">
        <h2 className="text-5xl font-bold text-gray-900 mt-10">
          Secure Auth Made Simple
        </h2>

        <p className="text-gray-600 text-lg mt-4 max-w-xl">
          Fast, clean and modern authentication flows built with Next.js,
          TailwindCSS and NextAuth MongoDB. Experience smooth login every time.
        </p>

        <div className="flex gap-5 mt-10">
          <Link
            href="/signin"
            className="bg-black text-white px-8 py-3 rounded-xl text-lg font-medium hover:bg-gray-800 transition"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="px-8 py-3 border border-gray-900 rounded-xl text-lg font-medium hover:bg-gray-900 hover:text-white transition"
          >
            Login
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-500 text-sm">
        © 2025 AmanAuth. All rights reserved.
      </footer>

    </main>
  );
}
