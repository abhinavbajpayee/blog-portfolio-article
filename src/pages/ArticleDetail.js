import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { loadArticles } from "../data/loadArticles";

export default function ArticleDetail({ showToast }) {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [views, setViews] = useState(0);

  // Load articles + select the one we need
  useEffect(() => {
    loadArticles().then(data => {
      const found = data.find(a => a.slug === slug);
      setArticle(found || null);
    });
  }, [slug]);

  // view counter (local only)
  useEffect(() => {
    if (!article) return;

    try {
      const key = `views:${article.slug}`;
      const v = parseInt(localStorage.getItem(key) || "0", 10) + 1;
      localStorage.setItem(key, String(v));
      setViews(v);

      if (showToast) showToast("Article opened", article.title);
    } catch {}
  }, [article]);

  // reading progress bar
  useEffect(() => {
    function update() {
      const el = document.getElementById("reading-progress");
      if (!el) return;

      const articleEl = document.querySelector(".article-detail");
      if (!articleEl) {
        el.style.width = "0%";
        return;
      }

      const rect = articleEl.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const full = articleEl.scrollHeight;
      const top = Math.max(0, -rect.top);
      const percent = Math.min(100, Math.max(0, (top / (full - windowHeight)) * 100));
      el.style.width = `${percent}%`;
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, [article]);

  if (!article) return <p>Loading article...</p>;

  return (
    <div className="article-detail">
      <img src={article.cover} className="detail-banner" alt="" />

      <h1>{article.title}</h1>

      <div className="article-meta">
        <span className="small muted">{article.date}</span> •{" "}
        <span className="small muted">{article.readingTime}</span>
      </div>

      <div className="article-actions">
        <div className="view-counter">👁 {views} views</div>

        <div style={{ marginLeft: "auto" }} className="floating-tags">
          {article.tags?.map(t => (
            <span key={t} className="tag-pill">{t}</span>
          ))}
        </div>
      </div>

      <div
        className="content"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      <div style={{ marginTop: 24, display: "flex", gap: 12 }}>
  <button className="btn outline" onClick={() => navigate("/articles")}>
    Back to Articles
  </button>

  {article.mediumUrl && (
    <a
      href={article.mediumUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="btn primary"
      style={{ textDecoration: "none" }}
    >
      Read on Medium →
    </a>
  )}
</div>

    </div>
  );
}
