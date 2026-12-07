import { redirect } from "next/navigation";
import { Suspense } from "react";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Recipe from "@/models/Recipe";
import { getSessionUser } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import CookbookClient from "@/components/CookbookClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "My Cookbook",
};

export default async function CookbookPage() {
  const sessionUser = await getSessionUser();
  if (!sessionUser) {
    redirect("/login");
  }

  await connectDB();

  const userDoc = await User.findById(sessionUser.userId)
    .populate("favorites")
    .lean();

  const serializeRecipe = (r) => ({
    _id: r._id.toString(),
    title: r.title,
    slug: r.slug,
    category: r.category,
    image: r.image,
  });

  const favorites = (userDoc?.favorites || []).map(serializeRecipe);

  const createdDocs = await Recipe.find({ createdBy: sessionUser.userId })
    .sort({ createdAt: -1 })
    .lean();

  const created = createdDocs.map(serializeRecipe);

  return (
    <>
      <Suspense fallback={<div className="h-16 bg-white border-b border-stone-200" />}>
        <Navbar user={sessionUser} />
      </Suspense>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-stone-900">
            My Cookbook
          </h1>
          <p className="text-stone-500 mt-1">
            Manage your saved favourite recipes and AI creations.
          </p>
        </div>

        <CookbookClient
          initialFavorites={favorites}
          initialCreated={created}
        />
      </main>
    </>
  );
}
