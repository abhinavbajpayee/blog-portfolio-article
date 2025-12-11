import React from "react";
import { Link } from "react-router-dom";


export default function AboutPreview() {
  return (
    <div className="panel">
      <h3>About Me</h3>
      <p className="muted">
        I’m a writer exploring technology, culture, and relationships.
      </p>
      <Link to="/about" className="btn outline">Learn More</Link>
    </div>
  );
}
