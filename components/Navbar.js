import Link from "next/link";
import { Suspense } from "react";
import NavbarSearch from "./NavbarSearch";
import LogoutButton from "./LogoutButton";

export default function Navbar({ user, showSearch = false }) {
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
          <Suspense fallback={<div className="hidden md:flex flex-1 max-w-md h-9" />}>
            <NavbarSearch />
          </Suspense>
        )}

        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link
            href="/cookbook"
            className="text-stone-600 hover:text-emerald-600 transition"
          >
            My Cookbook
          </Link>
          {user ? (
            <LogoutButton />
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
