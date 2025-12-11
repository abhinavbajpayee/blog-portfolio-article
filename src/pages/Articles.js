import React, { useEffect, useState, useRef } from "react";
import ArticlesGrid from "../components/ArticlesGrid";
import { loadArticles } from "../data/loadArticles";   // ✅ Use loader
import { useLocation } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function Articles({ showToast }) {
  const qParam = useQuery().get("q") || "";
  const [query, setQuery] = useState(qParam);
  const [activeTag, setActiveTag] = useState("");
  const [allArticles, setAllArticles] = useState([]);   // ✅ All loaded articles
  const [items, setItems] = useState([]);
  const [pageSize] = useState(6);
  const [hasMore, setHasMore] = useState(true);
  const pageRef = useRef(0);
  const loadingRef = useRef(false);

  // Load articles from Pexels API once
  useEffect(() => {
    loadArticles().then((data) => {
      setAllArticles(data);
    });
  }, []);

  // Get unique tags from loaded articles
  const allTags = Array.from(new Set(allArticles.map(a => a.tag)));

  // Filter + reset pagination when query / tag changes
  useEffect(() => {
    if (allArticles.length === 0) return;

    pageRef.current = 0;
    setItems([]);
    setHasMore(true);

    loadMore(true);

  }, [query, activeTag, allArticles]);

  function loadMore(initial = false) {
    if (loadingRef.current) return;
    loadingRef.current = true;

    setTimeout(() => {
      const start = pageRef.current * pageSize;

      const filtered = allArticles.filter(a => {
        const matchesQuery =
          !query ||
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.excerpt.toLowerCase().includes(query.toLowerCase()) ||
          a.tag.toLowerCase().includes(query.toLowerCase());

        const matchesTag = !activeTag || a.tag === activeTag;
        return matchesQuery && matchesTag;
      });

      const chunk = filtered.slice(start, start + pageSize);

      if (initial) {
        setItems(chunk);
      } else {
        setItems(prev => [...prev, ...chunk]);
      }

      pageRef.current += 1;
      if (start + pageSize >= filtered.length) setHasMore(false);

      loadingRef.current = false;
    }, 300);
  }

  // Infinite scroll
  useEffect(() => {
    function onScroll() {
      if (!hasMore) return;

      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.offsetHeight;

      if (docHeight - scrollBottom < 300) {
        loadMore();
      }
    }

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasMore, query, activeTag]);

  function clearFilters() {
    setActiveTag("");
    setQuery("");
    showToast && showToast("Filters cleared", "Showing all articles");
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <h2 className="section-title">All Articles</h2>
          <div className="small muted">{items.length} shown</div>
        </div>

        <div style={{ marginBottom: 10 }}>
          <input
            className="search"
            placeholder="Search articles..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="chips" aria-label="Filters">
          <button
            className={`chip ${activeTag === "" ? "active" : ""}`}
            onClick={() => { setActiveTag(""); showToast && showToast("Filter", "All tags"); }}
          >
            All
          </button>

          {allTags.map(tag => (
            <button
              key={tag}
              className={`chip ${activeTag === tag ? "active" : ""}`}
              onClick={() => { setActiveTag(tag); showToast && showToast("Filter", tag); }}
            >
              {tag}
            </button>
          ))}

          <button className="chip" onClick={clearFilters}>Clear</button>
        </div>

        <ArticlesGrid articles={items} />

        {hasMore ? (
          <div style={{ textAlign: "center", marginTop: 18 }}>
            <button className="btn primary" onClick={() => loadMore()}>
              Load more
            </button>
          </div>
        ) : (
          <div className="center small muted" style={{ marginTop: 18 }}>
            No more articles
          </div>
        )}
      </div>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="panel">
          <h4>Popular</h4>
          <ul style={{ listStyle: "none", paddingLeft: 0, marginTop: 12 }}>
            {allArticles.slice(0, 4).map(a => (
              <li key={a.slug} style={{ marginBottom: 12 }}>
                <a href={`/articles/${a.slug}`} style={{ color: "inherit", textDecoration: "none", fontWeight: 700 }}>
                  {a.title}
                </a>
                <div className="small muted">{a.date}</div>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ height: 12 }} />

        <div className="panel">
          <h4>Tags</h4>
          <div className="floating-tags" style={{ marginTop: 12 }}>
            {allTags.map(t => (
              <button key={t} className="tag-pill" onClick={() => setActiveTag(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
