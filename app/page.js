import Link from "next/link";
import { Suspense } from "react";
import { connectDB } from "@/lib/db";
import Recipe from "@/models/Recipe";
import { getSessionUser } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import RecipeGeneratorForm from "@/components/RecipeGeneratorForm";
import RecipeCard from "@/components/RecipeCard";

const CATEGORIES = ["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Healthy"];

export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }) {
  const resolvedParams = await searchParams;
  const activeCategory = resolvedParams?.category || "All";
  const searchQuery = resolvedParams?.q?.trim() || "";

  await connectDB();
  const user = await getSessionUser();

  const filter = {};
  if (activeCategory && activeCategory !== "All") {
    filter.category = activeCategory;
  }
  if (searchQuery) {
    const regex = new RegExp(searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [
      { title: regex },
      { description: regex },
      { ingredients: regex },
    ];
  }

  const recipes = await Recipe.find(filter)
    .sort({ createdAt: -1 })
    .limit(24)
    .lean();

  const buildCategoryHref = (cat) => {
    const params = new URLSearchParams();
    if (cat !== "All") params.set("category", cat);
    if (searchQuery) params.set("q", searchQuery);
    const qs = params.toString();
    return qs ? `/?${qs}` : "/";
  };

  return (
    <>
      <Suspense fallback={<div className="h-16 bg-white border-b border-stone-200" />}>
        <Navbar user={user} showSearch={true} />
      </Suspense>

      <section className="bg-gradient-to-b from-emerald-50 to-stone-50 py-14 px-4 border-b border-stone-200">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            Powered by Google Gemini AI
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-900 tracking-tight mb-4">
            Turn Your Ingredients Into Chef-Level Recipes
          </h1>
          <p className="text-stone-600 text-base sm:text-lg mb-8">
            Enter a dish name or list the ingredients sitting in your fridge, and let AI craft a step-by-step recipe with nutrition facts.
          </p>

          <RecipeGeneratorForm />
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-bold text-stone-900">
            {searchQuery
              ? `Search Results for "${searchQuery}"`
              : activeCategory !== "All"
              ? `${activeCategory} Recipes`
              : "Latest AI Recipes"}
          </h2>
          <div className="flex flex-wrap gap-2 text-sm font-medium">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <Link
                  key={cat}
                  href={buildCategoryHref(cat)}
                  className={`px-4 py-1.5 rounded-full transition ${
                    isActive
                      ? "bg-emerald-600 text-white"
                      : "bg-white border border-stone-200 text-stone-600 hover:border-emerald-500"
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>

        {recipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe._id.toString()}
                recipe={{
                  ...recipe,
                  _id: recipe._id.toString(),
                }}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-stone-200 rounded-2xl p-12 text-center">
            <p className="text-lg font-semibold text-stone-800 mb-2">
              {searchQuery || activeCategory !== "All"
                ? "No matching recipes found"
                : "No recipes generated yet"}
            </p>
            <p className="text-stone-500 text-sm mb-6">
              {searchQuery || activeCategory !== "All"
                ? "Try clearing your filters or generate a brand new recipe above!"
                : "Use the AI prompt box above to craft your first delicious recipe."}
            </p>
            {(searchQuery || activeCategory !== "All") && (
              <Link
                href="/"
                className="inline-block bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-emerald-700 transition"
              >
                Reset Filters
              </Link>
            )}
          </div>
        )}
      </main>
    </>
  );
}
