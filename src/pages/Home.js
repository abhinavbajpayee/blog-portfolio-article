import React, { useEffect, useState, useRef } from "react";
import Hero from "../components/Hero";
import ArticlesGrid from "../components/ArticlesGrid";
import AboutPreview from "../components/AboutPreview";
import { loadArticles } from "../data/loadArticles";

export default function Home({ showToast }) {
  const [articles, setArticles] = useState([]);
  const heroBgRef = useRef(null);

  // load articles with Pexels images
  useEffect(() => {
    loadArticles().then(data => setArticles(data));
  }, []);

  useEffect(() => {
    function onScroll() {
      const el = heroBgRef.current;
      if (!el) return;
      el.style.transform = `translateY(${window.scrollY * 0.08}px)`;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (showToast) {
      showToast("Welcome", "Explore my latest articles");
    }
  }, []);

  return (
    <div>
      <section className="hero">
        <div
          className="hero-bg"
          ref={heroBgRef}
          style={{
            backgroundImage: `url(${articles[0]?.cover || ""})`
          }}
        />
        <div className="hero-inner">
          <div className="hero-left">
            <h1>Words that inspire. Stories that stay.</h1>
            <p className="muted">Essays, long-form research and opinion — focused on technology, culture, and human behaviour.</p>

            <div className="hero-cta">
              <a href="/articles" className="btn primary">Read articles</a>
              <a href="/contact" className="btn outline">Work with me</a>
            </div>

            <div style={{ marginTop: 14 }}>
              <div className="floating-tags">
                <span className="tag-pill">#relationships</span>
                <span className="tag-pill">#AI</span>
                <span className="tag-pill">#essays</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden>
            <div style={{ fontWeight: 800, fontSize: 36 }}>AB</div>
          </div>
        </div>
      </section>

      <h2 className="section-title">Featured</h2>
      <ArticlesGrid articles={articles.slice(0, 3)} />

      <h2 className="section-title">About</h2>
      <AboutPreview />
    </div>
  );
}
