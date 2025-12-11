import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ArticleCard({ article, entering }) {
  const navigate = useNavigate();

  // Defensive: ensure article exists
  if (!article || typeof article !== "object") {
    return (
      <div className="card" role="article" aria-busy="true">
        <div className="card-media" style={{ backgroundColor: "#e9e9ea", height: 180 }} />
        <div className="card-body">
          <div className="meta">
            <span className="tag">Loading…</span>
            <span className="small muted">—</span>
          </div>
          <h3 style={{ marginTop: 8 }}>Loading…</h3>
          <p className="excerpt">Please wait</p>
        </div>
      </div>
    );
  }

  const coverStyle = article.cover
    ? { backgroundImage: `url(${article.cover})` }
    : { backgroundColor: "#f0f0f3" };

  const handleClick = (e) => {
    // if slug missing, prevent default and do nothing
    if (!article.slug) {
      e.preventDefault();
      console.warn("Article missing slug:", article);
      return;
    }
    // let Link handle navigation normally
  };

  return (
    <Link
      to={article.slug ? `/articles/${article.slug}` : "#"}
      className={`card ${entering ? "enter" : ""}`}
      onClick={handleClick}
      aria-label={article.title || "Article"}
    >
      {/* prefer <div> background for CSS masonry consistency */}
      <div
        className="card-media"
        style={{
          ...coverStyle,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: 180,
        }}
        role="img"
        aria-label={article.title}
      />
      <div className="card-body">
        <div className="meta">
          <span className="tag">{article.tag || "General"}</span>
          <span className="small muted">{article.readingTime || ""}</span>
        </div>

        <h3 style={{ marginTop: 8 }}>{article.title || "Untitled"}</h3>
        <p className="excerpt">{article.excerpt || ""}</p>

        {article.mediumUrl && (
          <a
            href={article.mediumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="small-btn"
            onClick={(e) => e.stopPropagation()} // stop Link
            style={{ marginTop: 8, display: "inline-block" }}
          >
            Read on Medium →
          </a>
        )}
      </div>
    </Link>
  );
}
