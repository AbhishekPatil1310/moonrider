// src/api/ContactApi.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/contact", // adjust if needed
  withCredentials: true,
});

export const sendMessage = (data) => API.post("/sendMessage", data);
