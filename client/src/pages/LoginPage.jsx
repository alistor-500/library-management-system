import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useReadingList } from "../context/ReadingListContext";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { dispatch } = useReadingList();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/login", formData);
      const token = res.data.access_token || res.data.token;
      localStorage.setItem("token", token);

      // Stretch: if your backend returns user's saved books or you fetch them:
      if (res.data.readingList) {
        dispatch({ type: "MERGE_BOOKS", payload: res.data.readingList });
      }

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 flex flex-col gap-2 max-w-sm">
      <h1 className="text-xl font-bold">Log In</h1>
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        required
      />
      {error && <p className="text-red-600">{error}</p>}
      <button type="submit">Log In</button>
    </form>
  );
}