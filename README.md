# ChefAI — AI-Powered Smart Recipe & Meal Studio

ChefAI is a full-stack Next.js App Router application powered by **Google Gemini AI**, **Unsplash API**, and **MongoDB Atlas**. Enter a dish name or list the ingredients you have on hand, and ChefAI generates a structured, step-by-step recipe with nutrition facts, realistic food photography, database caching, and personal cookbook management.

**[Try ChefAI live on Vercel](https://chefai-khaki.vercel.app)**

![ChefAI recipe generator](./public/UI%20Updated.png)

## Features

- **AI Recipe Generation & Prompt Validation**: Uses `@google/genai` (`gemini-3.5-flash-lite`) with Structured Outputs (JSON Schema) in a server-side Route Handler (`/api/recipes/generate`) to validate food prompts and generate `title`, `description`, `category`, `prepTime`, `cookTime`, `calories`, `ingredients`, and `instructions`.
- **Database Caching (MongoDB Atlas)**: Automatically checks MongoDB before calling Gemini or Unsplash so duplicate prompts are served instantly from cache.
- **Realistic Food Photography**: Fetches high-resolution landscape dish photos via the Unsplash API (`lib/unsplash.js`) with a graceful fallback.
- **SSR Feed, Search & Category Filtering**: Server-rendered home page (`app/page.js`) supporting live keyword search and category filtering (`All`, `Breakfast`, `Lunch`, `Dinner`, `Dessert`, `Healthy`).
- **Recipe Details & Progressive Rendering**: Dynamic `/recipe/[slug]` pages with `generateMetadata` (dynamic title, description, and Open Graph image), social sharing (Facebook, X/Twitter, Copy Link), and a `<Suspense>`-streamed **Similar Recipes** section.
- **Authentication & My Cookbook**: JWT + HTTP-only cookie authentication (`bcryptjs` + `jose`), `/login` and `/register` pages, "Save to Favourite" toggling, and a `/cookbook` dashboard where users can manage saved favourites and delete their own generated recipes.
- **Custom Error & 404 Handling**: Dedicated `not-found.js` and `error.js` boundaries.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Server Components, Route Handlers, React Suspense)
- **Styling**: Tailwind CSS v4
- **Database**: MongoDB Atlas & Mongoose
- **AI & Media**: Google Gemini API (`@google/genai`), Unsplash API
- **Auth**: `jose` (JWT) & `bcryptjs`

## Getting Started

1. **Navigate to the project directory and install dependencies:**
   ```bash
   cd chefai
   npm install
   ```

2. **Configure environment variables in `.env`:**
   ```env
   MONGODB_URI=your_mongodb_atlas_uri
   GEMINI_API_KEY=your_gemini_api_key
   UNSPLASH_ACCESS_KEY=your_unsplash_access_key
   UNSPLASH_SECRET_KEY=your_unsplash_secret_key
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
