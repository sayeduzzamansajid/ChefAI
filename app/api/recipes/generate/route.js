import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Recipe from "@/models/Recipe";
import { generateRecipeFromPrompt } from "@/lib/gemini";
import { fetchFoodImage } from "@/lib/unsplash";
import { getSessionUser } from "@/lib/auth";

function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const rawPrompt = body?.prompt;

    if (!rawPrompt || typeof rawPrompt !== "string" || rawPrompt.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter a dish name or list of ingredients." },
        { status: 400 }
      );
    }

    const normalizedPrompt = rawPrompt.trim().toLowerCase();
    await connectDB();

    // Check MongoDB cache first to save Gemini & Unsplash API quota
    const cachedRecipe = await Recipe.findOne({
      $or: [
        { prompt: normalizedPrompt },
        { title: { $regex: new RegExp(`^${normalizedPrompt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") } },
      ],
    }).lean();

    if (cachedRecipe) {
      return NextResponse.json({
        recipe: cachedRecipe,
        cached: true,
      });
    }

    // Validate prompt and generate structured recipe via Gemini
    let aiResult;
    try {
      aiResult = await generateRecipeFromPrompt(rawPrompt.trim());
    } catch (error) {
      const status = error?.status;
      if (error?.code === "MISSING_GEMINI_KEY" || status === 401 || status === 403) {
        console.error("Recipe generation error: Gemini access failed. Check GEMINI_API_KEY and project permissions.", status ?? error.code);
        return NextResponse.json(
          { error: "Recipe generation is unavailable because the server cannot authenticate with Gemini. Please contact the site owner." },
          { status: 503 }
        );
      }
      throw error;
    }

    if (!aiResult.isValidFoodPrompt || !aiResult.recipe) {
      return NextResponse.json(
        {
          error:
            aiResult.errorMessage ||
            "Please enter a valid food dish or cooking ingredients.",
        },
        { status: 400 }
      );
    }

    const { recipe: generated } = aiResult;
    const baseSlug = createSlug(generated.title);
    let slug = baseSlug;
    let counter = 1;

    // Ensure slug uniqueness in case a similar title already exists
    while (await Recipe.exists({ slug })) {
      slug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const image = await fetchFoodImage(generated.title);
    const sessionUser = await getSessionUser();

    const newRecipe = await Recipe.create({
      ...generated,
      slug,
      prompt: normalizedPrompt,
      image,
      createdBy: sessionUser?.userId || null,
    });

    return NextResponse.json(
      {
        recipe: newRecipe,
        cached: false,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Recipe generation error:", error);
    const status = error?.status || 500;
    const message =
      status === 429
        ? "Gemini API rate limit exceeded. Please wait a moment and try again."
        : "Failed to generate recipe. Please try again.";
    return NextResponse.json({ error: message }, { status });
  }
}
