import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ title, mode, toggleMode }) {
  const location = useLocation();

  const active = (path) => (location.pathname === path ? "active" : "");

  return (
    <nav className={`navbar ${mode === "dark" ? "navbar-dark" : "navbar-light"}`}>
      <div className="nav-container">
        <Link className="brand" to="/">{title}</Link>

        <ul className="nav-links">
          <li><Link className={`nav-link ${active("/")}`} to="/">Home</Link></li>
          <li><Link className={`nav-link ${active("/about")}`} to="/about">About</Link></li>
        </ul>

        <div className="switcher">
          <label className="switch">
            <input type="checkbox" onChange={toggleMode} checked={mode === "dark"} />
            <span className="slider" />
          </label>
          <span className="switch-label">{mode === "dark" ? "Dark" : "Light"} Mode</span>
        </div>
      </div>
    </nav>
  );
}
