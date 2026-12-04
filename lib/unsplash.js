const FALLBACK_FOOD_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80";

export async function fetchFoodImage(query) {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    return FALLBACK_FOOD_IMAGE;
  }

  try {
    const url = new URL("https://api.unsplash.com/search/photos");
    url.searchParams.set("query", `${query} food dish`);
    url.searchParams.set("per_page", "1");
    url.searchParams.set("orientation", "landscape");

    const res = await fetch(url.toString(), {
      headers: {
        Authorization: `Client-ID ${accessKey}`,
      },
      next: { revalidate: 86400 },
    });

    if (!res.ok) {
      return FALLBACK_FOOD_IMAGE;
    }

    const data = await res.json();
    const photo = data.results?.[0];
    return photo?.urls?.regular || FALLBACK_FOOD_IMAGE;
  } catch {
    return FALLBACK_FOOD_IMAGE;
  }
}
