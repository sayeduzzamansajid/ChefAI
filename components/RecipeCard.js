import Link from "next/link";

export default function RecipeCard({ recipe }) {
  return (
    <Link
      href={`/recipe/${recipe.slug}`}
      className="group bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition"
    >
      <div className="relative h-52 overflow-hidden bg-stone-200">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">
          {recipe.category}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-stone-900 group-hover:text-emerald-600 transition line-clamp-1">
          {recipe.title}
        </h3>
        <p className="text-stone-500 text-sm mt-1.5 line-clamp-2">
          {recipe.description}
        </p>
        <div className="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500 font-medium">
          <span>⏱ {recipe.prepTime + recipe.cookTime} mins</span>
          <span>🔥 {recipe.calories} kcal</span>
        </div>
      </div>
    </Link>
  );
}
