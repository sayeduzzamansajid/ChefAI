"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function Navbar({ user, showSearch = false }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (search.trim()) {
      params.set("q", search.trim());
    } else {
      params.delete("q");
    }
    router.push(`/?${params.toString()}`);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-xl text-emerald-600"
        >
          <span className="bg-emerald-600 text-white px-2.5 py-1 rounded-lg text-sm">
            AI
          </span>
          <span>ChefAI</span>
        </Link>

        {showSearch && (
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search saved recipes (e.g., Chicken, Pasta)..."
              className="w-full px-4 py-2 text-sm bg-stone-100 border border-stone-200 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white"
            />
          </form>
        )}

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link
            href="/cookbook"
            className="text-stone-600 hover:text-emerald-600 transition"
          >
            My Cookbook
          </Link>
          {user ? (
            <button
              onClick={handleLogout}
              className="text-rose-600 hover:underline cursor-pointer"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="text-stone-600 hover:text-emerald-600 transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="bg-emerald-600 text-white px-4 py-2 rounded-full hover:bg-emerald-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
