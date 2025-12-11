import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container center">
        <p>© {new Date().getFullYear()} Abhinav Bajpai — All Rights Reserved</p>
        <div className="small muted">Built with React • Available for commissions</div>
      </div>
    </footer>
  );
}
