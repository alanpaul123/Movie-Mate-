import React, { useState } from "react";
import { addItem } from "../api";

export default function ItemForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    kind: "movie",
    director: "",
    genre: "",
    platform: "",
    status: "wishlist",
    image_url: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await addItem(form);
      onAdd(res.data);
      setForm({
        title: "",
        kind: "movie",
        director: "",
        genre: "",
        platform: "",
        status: "wishlist",
        image_url: "",
      });
    } catch (err) {
      console.error("Error adding item:", err);
      alert("Failed to add item. Check backend connection.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md p-4 rounded-md mb-6 space-y-3"
    >
      <h3 className="text-lg font-semibold mb-2">Add Movie / TV Show</h3>

      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
        className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        name="director"
        placeholder="Director"
        value={form.director}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        name="genre"
        placeholder="Genre (comma-separated)"
        value={form.genre}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        name="platform"
        placeholder="Platform (Netflix, Prime, etc.)"
        value={form.platform}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <input
        name="image_url"
        placeholder="Image URL"
        value={form.image_url}
        onChange={handleChange}
        className="w-full border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="flex gap-3">
        <select
          name="kind"
          value={form.kind}
          onChange={handleChange}
          className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="movie">Movie</option>
          <option value="tv">TV Show</option>
        </select>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="wishlist">Wishlist</option>
          <option value="watching">Watching</option>
          <option value="completed">Completed</option>
        </select>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Add
        </button>
      </div>
    </form>
  );
}
