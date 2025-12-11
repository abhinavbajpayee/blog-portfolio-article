import React, { useEffect, useState } from "react";
import ArticleCard from "./ArticleCard";

/**
 * ArticlesGrid expects `articles` array (may be empty while loading).
 * This component marks incoming cards as "entering" for animation.
 */
export default function ArticlesGrid({ articles }) {
  const [enteringIds, setEnteringIds] = useState([]);

  useEffect(() => {
    if (!Array.isArray(articles)) {
      setEnteringIds([]);
      return;
    }
    // mark items as entering (for animation)
    const ids = articles.map((a) => a && a.slug).filter(Boolean);
    setEnteringIds(ids);

    const t = setTimeout(() => setEnteringIds([]), 650);
    return () => clearTimeout(t);
  }, [articles]);

  if (!articles) {
    return <div className="center muted">Loading articles…</div>;
  }

  if (articles.length === 0) {
    return <div className="center muted">No articles to show.</div>;
  }

  return (
    <div className="grid" aria-live="polite">
      {articles.map((a) => (
        // key should still be safe even if slug missing: use index fallback
        <ArticleCard key={a?.slug || Math.random().toString(36).slice(2, 9)} article={a} entering={enteringIds.includes(a?.slug)} />
      ))}
    </div>
  );
}
