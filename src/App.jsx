import React, { useEffect, useState } from "react";
import { getItems, updateProgress } from "./api";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

function App() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({
    kind: "",
    status: "",
    platform: "",
  });

  const buildQuery = () => {
    const params = new URLSearchParams();
    if (filters.kind) params.append("kind", filters.kind);
    if (filters.status) params.append("status", filters.status);
    if (filters.platform) params.append("platform", filters.platform);
    return params.toString() ? `?${params.toString()}` : "";
  };

  const loadItems = async () => {
    const res = await getItems(buildQuery());
    setItems(res.data);
  };

  useEffect(() => {
    loadItems();
  }, [filters]);

  const handleAdd = (newItem) => setItems([...items, newItem]);
  const handleDelete = (id) => setItems(items.filter((item) => item.id !== id));
  const handleProgress = async (id, delta) => {
    await updateProgress(id, delta);
    loadItems();
  };
  const handleFilterChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-center">🎬 MovieMate</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          name="kind"
          value={filters.kind}
          onChange={handleFilterChange}
          className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Types</option>
          <option value="movie">Movies</option>
          <option value="tv">TV Shows</option>
        </select>

        <select
          name="status"
          value={filters.status}
          onChange={handleFilterChange}
          className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Status</option>
          <option value="wishlist">Wishlist</option>
          <option value="watching">Watching</option>
          <option value="completed">Completed</option>
        </select>

        <input
          name="platform"
          placeholder="Platform"
          value={filters.platform}
          onChange={handleFilterChange}
          className="border px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
        />

        <button
          onClick={loadItems}
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Apply
        </button>
      </div>

      <ItemForm onAdd={handleAdd} />
      <ItemList items={items} onDelete={handleDelete} onProgress={handleProgress} />
    </div>
  );
}

export default App;
