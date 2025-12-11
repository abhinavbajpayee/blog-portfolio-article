import React, { useState, useRef, useEffect } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

export default function Navbar({ dark, setDark, showToast }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const dropdownRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  /** CLICK OUTSIDE TO CLOSE DROPDOWN */
  useEffect(() => {
    function handleOutsideClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  /** SEARCH */
  function submitSearch(e) {
    e.preventDefault();
    navigate(`/articles?q=${encodeURIComponent(q || "")}`);
    setSearchOpen(false);
    if (showToast)
      showToast(
        "Search applied",
        q ? `Showing results for "${q}"` : "Showing all articles"
      );
  }

  function openSearch() {
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 80);
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand">
          ABHINAV BAJPAI
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>

          {/* DROPDOWN FIXED — CLICK TO TOGGLE */}
          <div className="dropdown" ref={dropdownRef}>
            <span
              className="dropdown-btn"
              onClick={() => setOpen((prev) => !prev)}
            >
              Articles ▼
            </span>

            {open && (
              <div className="dropdown-menu" role="menu">
                <Link to="/articles" onClick={() => setOpen(false)}>
                  All Articles
                </Link>
                <Link to="/articles?q=trending" onClick={() => setOpen(false)}>
                  Trending
                </Link>
                <Link to="/articles?q=latest" onClick={() => setOpen(false)}>
                  Latest
                </Link>
              </div>
            )}
          </div>

          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>

          {/* SEARCH BAR */}
          <form onSubmit={submitSearch} className="search-wrap">
            <input
              ref={inputRef}
              className={`search-input ${searchOpen ? "expanded" : ""}`}
              placeholder="Search articles..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setSearchOpen(true)}
            />

            {!searchOpen && (
              <button
                type="button"
                className="search-icon"
                aria-label="Open search"
                onClick={openSearch}
              >
                🔍
              </button>
            )}

            {searchOpen && (
              <button type="submit" className="search-icon" aria-label="Submit">
                ↵
              </button>
            )}
          </form>

          {/* DARK MODE BUTTON */}
          <button
            className="dark-toggle"
            onClick={() => {
              setDark(!dark);
              if (showToast)
                showToast(
                  "Theme switched",
                  !dark ? "Dark mode enabled" : "Light mode enabled"
                );
            }}
            aria-label="Toggle theme"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </nav>
      </div>
    </header>
  );
}
