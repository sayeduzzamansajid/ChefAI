import { connectDB } from "@/lib/db";
import Recipe from "@/models/Recipe";
import RecipeCard from "./RecipeCard";

export default async function SimilarRecipes({ category, currentRecipeId }) {
  await connectDB();

  const similar = await Recipe.find({
    category,
    _id: { $ne: currentRecipeId },
  })
    .sort({ createdAt: -1 })
    .limit(3)
    .lean();

  if (similar.length === 0) {
    return null;
  }

  return (
    <section className="mt-14 pt-10 border-t border-stone-200">
      <h2 className="text-2xl font-bold text-stone-900 mb-6">
        Similar {category} Recipes
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {similar.map((item) => (
          <RecipeCard
            key={item._id.toString()}
            recipe={{ ...item, _id: item._id.toString() }}
          />
        ))}
      </div>
    </section>
  );
}
