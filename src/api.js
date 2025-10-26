// src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://movie-mate-backend.onrender.com", 
});

export const getItems = (query = "") => API.get(`/items${query}`);
export const addItem = (data) => API.post("/items", data);
export const updateItem = (id, data) => API.put(`/items/${id}`, data);
export const deleteItem = (id) => API.delete(`/items/${id}`);
export const updateProgress = (id, delta) =>
  API.post(`/items/${id}/progress`, { delta });
export const addReview = (id, data) => API.post(`/items/${id}/review`, data);
