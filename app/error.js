"use client";

import Link from "next/link";

export default function GlobalError({ error, reset }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-stone-200 shadow-sm p-8 text-center">
        <span className="inline-block bg-rose-100 text-rose-700 text-xs font-bold px-3 py-1 rounded-full mb-4">
          Error
        </span>
        <h1 className="text-2xl font-extrabold text-stone-900 mb-2">
          Something Went Wrong
        </h1>
        <p className="text-stone-500 text-sm mb-6">
          {error?.message || "An unexpected error occurred while loading this page."}
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => reset()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold px-5 py-2.5 rounded-xl transition"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
