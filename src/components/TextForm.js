import React, { useState } from "react";

export default function TextForm({ heading, mode, showAlert }) {
  const [text, setText] = useState("");

  const handleUpper = () => {
    setText(text.toUpperCase());
    showAlert("Converted to UPPERCASE");
  };

  const handleLower = () => {
    setText(text.toLowerCase());
    showAlert("Converted to lowercase");
  };

  const handleClear = () => {
    setText("");
    showAlert("Text cleared");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      showAlert("Copied to clipboard");
    } catch {
      showAlert("Copy failed", "error");
    }
  };

  const handleExtraSpaces = () => {
    setText(text.replace(/\s+/g, " ").trim());
    showAlert("Extra spaces removed");
  };

  const handleChange = (e) => setText(e.target.value);

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const minutes = (0.008 * words).toFixed(2); // ~125 wpm, like in the tutorial

  return (
    <div className="textform">
      <h2 className="heading">{heading}</h2>
      <textarea
        className={`textarea ${mode === "dark" ? "textarea-dark" : ""}`}
        rows="8"
        value={text}
        onChange={handleChange}
        placeholder="Enter your text here..."
      />
      <div className="btn-row">
        <button disabled={!text} onClick={handleUpper}>UPPERCASE</button>
        <button disabled={!text} onClick={handleLower}>lowercase</button>
        <button disabled={!text} onClick={handleExtraSpaces}>Remove Extra Spaces</button>
        <button disabled={!text} onClick={handleCopy}>Copy</button>
        <button disabled={!text} onClick={handleClear}>Clear</button>
      </div>

      <div className="summary">
        <h3>Your text summary</h3>
        <p>{words} words & {chars} characters</p>
        <p>~ {minutes} minutes read</p>
        <h3>Preview</h3>
        <p className="preview">{text || "Nothing to preview!"}</p>
      </div>
    </div>
  );
}
