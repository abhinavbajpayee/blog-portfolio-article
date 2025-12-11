import React, { useState, useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";

function ScrollToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return show ? (
    <button
      className="scroll-top-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
    >
      ↑
    </button>
  ) : null;
}

function PageTransition({ children }) {
  const location = useLocation();
  return (
    <div key={location.pathname} className="page-fade">
      {children}
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => {
    // preserve preference
    try {
      const v = localStorage.getItem("theme");
      return v === "dark";
    } catch {
      return false;
    }
  });

  const [toast, setToast] = useState({ show: false, title: "", body: "" });
  const toastTimer = useRef(null);

  useEffect(() => {
    document.body.className = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);

  // expose showToast to children via prop
  function showToast(title, body = "") {
    setToast({ show: true, title, body });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToast((t) => ({ ...t, show: false }));
    }, 3800);
  }

  // reading progress element (updated by ArticleDetail)
  useEffect(() => {
    // ensure reading-progress element exists
    let el = document.getElementById("reading-progress");
    if (!el) {
      el = document.createElement("div");
      el.id = "reading-progress";
      el.className = "reading-progress";
      document.body.appendChild(el);
    }
    return () => {};
  }, []);

  return (
    <>
      <Navbar dark={dark} setDark={setDark} showToast={showToast} />
      <PageTransition>
        <div className="container">
          <Routes>
            <Route
              path="/"
              element={<Home showToast={showToast} />}
            />
            <Route
              path="/articles"
              element={<Articles showToast={showToast} />}
            />
            <Route
              path="/articles/:slug"
              element={<ArticleDetail showToast={showToast} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </PageTransition>

      <ScrollToTopButton />
      <Footer />

      {/* Toast */}
      <div className={`toast ${toast.show ? "show" : ""}`} role="status" aria-live="polite">
        <div>
          <div className="title">{toast.title}</div>
          <div className="body">{toast.body}</div>
        </div>
      </div>
    </>
  );
}
