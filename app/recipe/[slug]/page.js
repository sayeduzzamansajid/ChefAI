import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connectDB } from "@/lib/db";
import Recipe from "@/models/Recipe";
import User from "@/models/User";
import { getSessionUser } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import RecipeActions from "@/components/RecipeActions";
import SimilarRecipes from "@/components/SimilarRecipes";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  await connectDB();
  const recipe = await Recipe.findOne({ slug }).lean();

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    };
  }

  return {
    title: recipe.title,
    description: recipe.description,
    openGraph: {
      title: `${recipe.title} — ChefAI`,
      description: recipe.description,
      images: [
        {
          url: recipe.image,
          width: 1200,
          height: 630,
          alt: recipe.title,
        },
      ],
    },
  };
}

export default async function RecipeDetailsPage({ params }) {
  const { slug } = await params;
  await connectDB();

  const recipe = await Recipe.findOne({ slug }).lean();
  if (!recipe) {
    notFound();
  }

  const sessionUser = await getSessionUser();
  let isFavorited = false;

  if (sessionUser) {
    const userDoc = await User.findById(sessionUser.userId)
      .select("favorites")
      .lean();
    if (userDoc?.favorites) {
      isFavorited = userDoc.favorites.some(
        (favId) => favId.toString() === recipe._id.toString()
      );
    }
  }

  return (
    <>
      <Suspense fallback={<div className="h-16 bg-white border-b border-stone-200" />}>
        <Navbar user={sessionUser} />
      </Suspense>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between mb-4">
          <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            {recipe.category}
          </span>
          <Link
            href="/"
            className="text-sm text-stone-500 hover:text-emerald-600"
          >
            &larr; Back to Recipes
          </Link>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 mb-3">
          {recipe.title}
        </h1>
        <p className="text-stone-600 text-lg mb-6">{recipe.description}</p>

        <RecipeActions
          recipeId={recipe._id.toString()}
          initialFavorited={isFavorited}
          isLoggedIn={Boolean(sessionUser)}
          title={recipe.title}
        />

        <div className="rounded-2xl overflow-hidden h-72 sm:h-96 mb-8 bg-stone-200 shadow-sm">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-3 gap-4 bg-white border border-stone-200 rounded-2xl p-5 mb-10 text-center">
          <div>
            <p className="text-xs text-stone-400 uppercase font-semibold">
              Prep Time
            </p>
            <p className="text-xl font-bold text-stone-900 mt-1">
              {recipe.prepTime} mins
            </p>
          </div>
          <div className="border-x border-stone-200">
            <p className="text-xs text-stone-400 uppercase font-semibold">
              Cook Time
            </p>
            <p className="text-xl font-bold text-stone-900 mt-1">
              {recipe.cookTime} mins
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-400 uppercase font-semibold">
              Calories
            </p>
            <p className="text-xl font-bold text-emerald-600 mt-1">
              {recipe.calories} kcal
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 bg-white border border-stone-200 rounded-2xl p-6 h-fit">
            <h2 className="text-xl font-bold text-stone-900 mb-4">
              Ingredients
            </h2>
            <ul className="space-y-3 text-sm text-stone-700">
              {recipe.ingredients.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 bg-white border border-stone-200 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-stone-900 mb-5">
              Cooking Instructions
            </h2>
            <ol className="space-y-5 text-stone-700">
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-sm">
                    {idx + 1}
                  </span>
                  <p className="pt-1 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="mt-14 pt-10 border-t border-stone-200">
              <div className="h-7 w-48 bg-stone-200 rounded animate-pulse mb-6" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-72 bg-stone-200 rounded-2xl animate-pulse"
                  />
                ))}
              </div>
            </div>
          }
        >
          <SimilarRecipes
            category={recipe.category}
            currentRecipeId={recipe._id.toString()}
          />
        </Suspense>
      </main>
    </>
  );
}
