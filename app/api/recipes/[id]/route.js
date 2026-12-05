import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Recipe from "@/models/Recipe";
import User from "@/models/User";
import { getSessionUser } from "@/lib/auth";

export async function DELETE(request, { params }) {
  try {
    const sessionUser = await getSessionUser();
    if (!sessionUser) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    const { id } = await params;
    await connectDB();

    const recipe = await Recipe.findById(id);
    if (!recipe) {
      return NextResponse.json({ error: "Recipe not found" }, { status: 404 });
    }

    if (recipe.createdBy?.toString() !== sessionUser.userId) {
      return NextResponse.json(
        { error: "You can only delete recipes you created" },
        { status: 403 }
      );
    }

    await Recipe.findByIdAndDelete(id);
    await User.updateMany(
      { favorites: id },
      { $pull: { favorites: id } }
    );

    return NextResponse.json({ message: "Recipe deleted successfully" });
  } catch (error) {
    console.error("Delete recipe error:", error);
    return NextResponse.json(
      { error: "Failed to delete recipe" },
      { status: 500 }
    );
  }
}
