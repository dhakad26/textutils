import React from "react";

export default function About({ mode }) {
  return (
    <div className="about">
      <h2>About TextUtils</h2>
      <p>
        TextUtils lets you transform your text quickly—convert case, remove extra spaces,
        copy results, and get instant word/character counts.
      </p>
      <p>Built with React and a simple light/dark theme toggle.</p>
      <div className={`about-card ${mode === "dark" ? "about-dark" : ""}`}>
        <ul>
          <li>Uppercase / lowercase</li>
          <li>Remove extra spaces</li>
          <li>Copy to clipboard</li>
          <li>Word & character count, reading time</li>
        </ul>
      </div>
    </div>
  );
}
