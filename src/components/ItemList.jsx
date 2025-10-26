import React, { useState } from "react";
import { deleteItem, updateProgress, addReview } from "../api";

export default function ItemList({ items, onDelete, onProgress }) {
  const [reviewData, setReviewData] = useState({});
  const [editingId, setEditingId] = useState(null);

  const handleReviewSubmit = async (id) => {
    const data = {
      rating: reviewData[id]?.rating,
      review: reviewData[id]?.review,
      notes: reviewData[id]?.notes,
    };
    await addReview(id, data);
    setReviewData({ ...reviewData, [id]: { rating: "", review: "", notes: "" } });
    setEditingId(null);
    onProgress(id, 0);
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setReviewData({
      ...reviewData,
      [item.id]: {
        rating: item.rating || "",
        review: item.review || "",
        notes: item.notes || "",
      },
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.length === 0 && <p className="text-gray-500">No items found.</p>}

      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white shadow-md rounded-md p-4 flex gap-4 hover:shadow-lg transition-shadow duration-200"
        >
          {item.image_url ? (
            <img
              src={item.image_url}
              alt={item.title}
              className="w-24 h-36 object-cover rounded-md"
            />
          ) : (
            <div className="w-24 h-36 bg-gray-200 flex items-center justify-center rounded-md text-gray-500 text-sm">
              No Image
            </div>
          )}

          <div className="flex-1 flex flex-col">
            <div className="flex justify-between items-center">
              <h4 className="font-semibold text-lg">{item.title}</h4>
              <span
                className={`text-xs px-2 py-1 rounded-md ${
                  item.status === "completed"
                    ? "bg-green-500 text-white"
                    : item.status === "watching"
                    ? "bg-blue-500 text-white"
                    : "bg-yellow-500 text-white"
                }`}
              >
                {item.status.toUpperCase()}
              </span>
            </div>

            <p className="text-sm text-gray-600">Platform: {item.platform || "N/A"}</p>

            {item.kind === "tv" && (
              <p className="text-sm mt-1">
                Episodes: {item.episodes_watched}/{item.total_episodes}{" "}
                <button
                  onClick={() => onProgress(item.id, 1)}
                  className="ml-2 text-blue-500 hover:underline text-xs"
                >
                  +1 Ep
                </button>
              </p>
            )}

            {/* Display saved review info */}
            {(item.rating || item.review || item.notes) && (
              <div className="mt-2 border-t pt-2 text-sm text-gray-700">
                {item.rating && (
                  <p>
                    ⭐ <span className="font-medium">Rating:</span> {item.rating}/10
                  </p>
                )}
                {item.review && (
                  <p className="mt-1">
                    💬 <span className="font-medium">Review:</span> {item.review}
                  </p>
                )}
                {item.notes && (
                  <p className="mt-1">
                    📝 <span className="font-medium">Notes:</span> {item.notes}
                  </p>
                )}
              </div>
            )}

            {/* Review editor */}
            {editingId === item.id ? (
              <div className="mt-2 space-y-2">
                <input
                  type="number"
                  placeholder="Rating 0-10"
                  value={reviewData[item.id]?.rating || ""}
                  onChange={(e) =>
                    setReviewData({
                      ...reviewData,
                      [item.id]: { ...reviewData[item.id], rating: e.target.value },
                    })
                  }
                  className="w-24 border px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <textarea
                  placeholder="Review..."
                  value={reviewData[item.id]?.review || ""}
                  onChange={(e) =>
                    setReviewData({
                      ...reviewData,
                      [item.id]: { ...reviewData[item.id], review: e.target.value },
                    })
                  }
                  className="w-full border px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <input
                  type="text"
                  placeholder="Notes..."
                  value={reviewData[item.id]?.notes || ""}
                  onChange={(e) =>
                    setReviewData({
                      ...reviewData,
                      [item.id]: { ...reviewData[item.id], notes: e.target.value },
                    })
                  }
                  className="w-full border px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                <div className="flex gap-2 mt-1">
                  <button
                    onClick={() => handleReviewSubmit(item.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-300 px-3 py-1 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => startEditing(item)}
                className="mt-2 bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 self-start"
              >
                {item.rating || item.review || item.notes ? "Edit Review" : "Add Review"}
              </button>
            )}

            <button
              onClick={async () => {
                await deleteItem(item.id);
                onDelete(item.id);
              }}
              className="mt-2 bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600 self-start"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
