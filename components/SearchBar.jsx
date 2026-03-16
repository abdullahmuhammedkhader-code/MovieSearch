import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearchClick = () => {
    onSearch(query);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch(query);
    }
  };

  return (
    <div style={styles.searchBar}>
      <input
        type="text"
        placeholder="Search by movie title..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        style={styles.input}
      />
      <button onClick={handleSearchClick} style={styles.button}>
        Search
      </button>
    </div>
  );
};

const styles = {
  searchBar: {
    display: "flex",
    gap: "12px",
    marginBottom: "24px",
    width: "100%",
    maxWidth: "640px",
    marginInline:"auto",
    background: "rgba(15,23,42,0.75)",
    borderRadius: "999px",
    padding: "4px",
    boxShadow: "0 18px 45px rgba(0,0,0,0.45)",
    backdropFilter: "blur(18px) saturate(180%)",
    WebkitBackdropFilter: "blur(18px) saturate(180%)",
    border: "1px solid rgba(148,163,184,0.45)",
    
    
  },
  input: {
    flex: 1,
    padding: "10px 16px",
    fontSize: "16px",
    borderRadius: "999px",
    border: "none",
    outline: "none",
    background: "transparent",
    color: "#e5e7eb",
  },
  button: {
    padding: "10px 20px",
    fontSize: "15px",
    cursor: "pointer",
    borderRadius: "999px",
    border: "none",
    background:
      "linear-gradient(135deg, #6366f1 0%, #ec4899 50%, #f97316 100%)",
    color: "#f9fafb",
    fontWeight: 600,
    letterSpacing: "0.03em",
    boxShadow: "0 10px 30px rgba(99,102,241,0.55)",
    transition: "transform 0.12s ease, box-shadow 0.12s ease, filter 0.12s ease",
  },
};

export default SearchBar;