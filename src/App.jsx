// src/App.jsx
import React, { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  async function searchBooks() {
    const q = query.trim();
    if (!q) return;
    setLoading(true);
    try {
      const result = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(q)}`
      );
      const data = await result.json();
      setBooks(data.docs || []);
    } catch (err) {
      console.error(err);
      alert("Search failed — check console for details.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20, fontFamily: "system-ui, sans-serif" }}>
      <h1>Book Finder</h1>
      <div style={{ marginBottom: 12 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search books by title..."
          style={{ padding: 8, width: 260 }}
          onKeyDown={(e) => e.key === "Enter" && searchBooks()}
        />
        <button onClick={searchBooks} style={{ marginLeft: 8, padding: "8px 12px" }}>
          Search
        </button>
      </div>

      {loading && <p>Loading…</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {books.slice(0, 10).map((b) => (
          <li key={b.key} style={{ marginBottom: 14 }}>
            <strong>{b.title}</strong>
            <div style={{ fontSize: 13, color: "#444" }}>
              {b.author_name?.join(", ") || "Unknown author"}
            </div>
            {b.first_publish_year && (
              <div style={{ fontSize: 12, color: "#666" }}>Published: {b.first_publish_year}</div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
