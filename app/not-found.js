import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-stone-200 shadow-sm p-8 text-center">
        <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full mb-4">
          404
        </span>
        <h1 className="text-2xl font-extrabold text-stone-900 mb-2">
          Recipe Not Found
        </h1>
        <p className="text-stone-500 text-sm mb-6">
          Sorry, we couldn&apos;t find the recipe you&apos;re looking for. It may have been removed or the link is incorrect.
        </p>
        <Link
          href="/"
          className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-xl transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
