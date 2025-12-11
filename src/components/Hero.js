import React from "react";
import { Link } from "react-router-dom";


export default function Hero() {
  return (
    <section className="hero">
      <h1>Words that inspire.<br/>Stories that stay.</h1>
      <p className="muted">Essays, research and thoughts on tech, culture & modern relationships.</p>

      <div className="hero-btns">
        <Link to="/articles" className="btn primary">Read Articles</Link>
        <Link to="/contact" className="btn outline">Work with Me</Link>
      </div>
    </section>
  );
}
