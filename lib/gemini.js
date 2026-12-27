import { GoogleGenAI, Type } from "@google/genai";

const recipeResponseSchema = {
  type: Type.OBJECT,
  properties: {
    isValidFoodPrompt: {
      type: Type.BOOLEAN,
      description:
        "True if the user input is about food, a dish, or cooking ingredients. False if it is unrelated (e.g., coding, math, general chat).",
    },
    errorMessage: {
      type: Type.STRING,
      description:
        "A friendly error message explaining why the prompt was rejected if isValidFoodPrompt is false.",
    },
    recipe: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        description: { type: Type.STRING },
        category: {
          type: Type.STRING,
          enum: ["Breakfast", "Lunch", "Dinner", "Dessert", "Healthy"],
        },
        prepTime: { type: Type.INTEGER },
        cookTime: { type: Type.INTEGER },
        calories: { type: Type.INTEGER },
        ingredients: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        instructions: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
      },
      required: [
        "title",
        "description",
        "category",
        "prepTime",
        "cookTime",
        "calories",
        "ingredients",
        "instructions",
      ],
    },
  },
  required: ["isValidFoodPrompt"],
};

export async function generateRecipeFromPrompt(prompt) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw Object.assign(new Error("Missing GEMINI_API_KEY"), { code: "MISSING_GEMINI_KEY" });
  }
  const ai = new GoogleGenAI({ apiKey });
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `You are ChefAI, an expert culinary assistant.
Analyze the following user input: "${prompt}".
First, validate whether this input is related to food, cooking ingredients, or a dish name.
If it is NOT related to food or cooking (for example: "Write a JavaScript code", "Who is the president", "Solve 2+2"), set isValidFoodPrompt to false and provide a polite errorMessage.
If it IS related to food or cooking, set isValidFoodPrompt to true and generate a complete, delicious, realistic recipe in the structured format.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: recipeResponseSchema,
      temperature: 0.7,
    },
  });

  return JSON.parse(response.text);
}
