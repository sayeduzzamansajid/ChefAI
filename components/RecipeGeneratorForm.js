"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const SUGGESTIONS = [
  "Eggs, Spinach & Feta Omelette",
  "Spicy Garlic Butter Shrimp",
  "Healthy Avocado Quinoa Bowl",
];

export default function RecipeGeneratorForm() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/recipes/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      router.push(`/recipe/${data.recipe.slug}`);
    } catch {
      setError("Network error. Please check your connection and try again.");
      setLoading(false);
    }
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
      >
        <input
          type="text"
          required
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={loading}
          placeholder="e.g., Chicken breast, garlic, lemon, olive oil OR Beef Biryani..."
          className="flex-1 px-5 py-4 rounded-xl border border-stone-300 bg-white shadow-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-7 py-4 rounded-xl shadow-sm transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Generating..." : "Generate Recipe"}
        </button>
      </form>

      {error && (
        <div className="mt-4 max-w-2xl mx-auto bg-rose-50 border border-rose-200 text-rose-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-stone-500">
        <span>Try:</span>
        {SUGGESTIONS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setPrompt(item)}
            className="px-3 py-1.5 bg-white border border-stone-200 rounded-full hover:border-emerald-500 hover:text-emerald-600 transition cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
