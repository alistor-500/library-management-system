import { useState, useEffect } from "react";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => onSearch(query), 400); // schedule
    return () => clearTimeout(timer); // cleanup: cancel on next keystroke
  }, [query]);

  return (
    <input
      type="text"
      placeholder="Search by title or author..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="w-full rounded border border-gray-300 p-2 sm:w-80"
    />
  );
}
