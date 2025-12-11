export async function getPexelsImage(query) {
  const API_KEY = "bY18XYS6pM6J7CDVhuI44i9evUekF4Ny9RNm5X4oyiByDfBsVBCz9pP6";

  try {
    const res = await fetch(
      `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`,
      {
        headers: {
          Authorization: API_KEY,
        },
      }
    );

    const data = await res.json();

    if (data.photos && data.photos.length > 0) {
      return data.photos[0].src.large2x; // best size
    }

    // fallback
    return "https://via.placeholder.com/1200x800?text=No+Image";
  } catch (err) {
    console.error("Pexels error:", err);
    return "https://via.placeholder.com/1200x800?text=Error";
  }
}
