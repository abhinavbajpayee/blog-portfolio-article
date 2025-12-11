import { getPexelsImage } from "../utils/getPexelsImage";
import rawArticles from "./articles";

const tagKeywords = {
  "Technology": "technology,ai,futuristic,coding",
  "Tech & AI": "technology,ai,future,robotics",
  "Opinion": "minimalism,idea,thinking,writing",
  "Writing": "writing,books,notes,author",
  "Self": "mindfulness,focus,lifestyle",
  "Design": "design,geometry,colors,patterns"
};

export async function loadArticles() {
  const result = [];

  for (const a of rawArticles) {
    const keyword = tagKeywords[a.tag] || a.tag || a.title;
    const cover = await getPexelsImage(keyword);

    result.push({ ...a, cover });
  }

  return result;
}
