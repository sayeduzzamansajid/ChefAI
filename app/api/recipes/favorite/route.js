import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { getSessionUser } from "@/lib/auth";

export async function POST(request) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const { recipeId } = await request.json();
    if (!recipeId) {
      return NextResponse.json(
        { error: "Recipe ID is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findById(sessionUser.userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const isFavorited = user.favorites.some(
      (favId) => favId.toString() === recipeId
    );

    if (isFavorited) {
      user.favorites = user.favorites.filter(
        (favId) => favId.toString() !== recipeId
      );
    } else {
      user.favorites.push(recipeId);
    }

    await user.save();

    return NextResponse.json({
      favorited: !isFavorited,
    });
  } catch (error) {
    console.error("Favorite toggle error:", error);
    return NextResponse.json(
      { error: "Failed to update favourites" },
      { status: 500 }
    );
  }
}
