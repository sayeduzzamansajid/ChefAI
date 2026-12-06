"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RecipeActions({ recipeId, initialFavorited, isLoggedIn, title }) {
  const router = useRouter();
  const [favorited, setFavorited] = useState(initialFavorited);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleFavorite = async () => {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/recipes/favorite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipeId }),
      });

      if (res.status === 401) {
        router.push("/login");
        return;
      }

      if (res.ok) {
        const data = await res.json();
        setFavorited(data.favorited);
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleShareFacebook = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleShareTwitter = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out this AI-generated recipe: ${title}`);
    window.open(
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-stone-200">
      <button
        type="button"
        onClick={handleFavorite}
        disabled={loading}
        className={`flex items-center gap-2 font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer border ${
          favorited
            ? "bg-rose-600 text-white border-rose-600 hover:bg-rose-700"
            : "bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-600 hover:text-white"
        }`}
      >
        <span>♥</span>
        <span>{favorited ? "Saved to Favourite" : "Save to Favourite"}</span>
      </button>

      <div className="flex items-center gap-2 text-sm">
        <span className="text-stone-500 font-medium mr-1">Share:</span>
        <button
          type="button"
          onClick={handleShareFacebook}
          className="px-3.5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition cursor-pointer"
        >
          Facebook
        </button>
        <button
          type="button"
          onClick={handleShareTwitter}
          className="px-3.5 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-900 transition cursor-pointer"
        >
          X / Twitter
        </button>
        <button
          type="button"
          onClick={handleCopyLink}
          className="px-3.5 py-2 bg-stone-200 text-stone-700 rounded-lg hover:bg-stone-300 transition cursor-pointer"
        >
          {copied ? "Copied!" : "Copy Link"}
        </button>
      </div>
    </div>
  );
}
