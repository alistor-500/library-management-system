import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios
      .get(`${import.meta.env.VITE_API_URL}/books/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => {
        console.error(err);
        setError(
          err.response?.status === 404
            ? "Book not found."
            : "Could not load this book."
        );
      })
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div>
      <Link to="/" className="text-blue-600 hover:underline">
        ← Back to catalog
      </Link>

      {loading && <p className="mt-4">Loading...</p>}
      {error && <p className="mt-4 text-red-600">{error}</p>}

      {book && (
        <div className="mt-4">
          <h1 className="text-3xl font-bold">{book.title}</h1>
          <p className="text-lg text-gray-600">by {book.author}</p>
          {book.genre?.name && <p className="mt-2">Genre: {book.genre.name}</p>}
          {book.description && <p className="mt-4">{book.description}</p>}
        </div>
      )}
    </div>
  );
}
