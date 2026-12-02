import { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "./BookCard.jsx";

export default function BookGrid({ search, genreId }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false; // ignore stale responses if inputs change mid-request
    setLoading(true);
    setError(null);

    const params = { limit: 100 }; // your API defaults to 10 per page
    if (search) params.search = search;
    if (genreId) params.genreId = genreId;

    axios
      .get(`${import.meta.env.VITE_API_URL}/books`, { params })
      .then((res) => {
        const list = Array.isArray(res.data) ? res.data : res.data.data ?? [];
        if (!cancelled) setBooks(list);
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) setError("Could not load books. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [search, genreId]);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </div>
  );
}