import axios from "axios";

// Server-side axios client for Next.js API routes to call Go backend
// Client-side code should use fetch() with relative URLs like /api/rest/questions

export const apiClient = axios.create({
  baseURL: process.env.GO_BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiAdminClient = axios.create({
  baseURL: process.env.GO_BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `bearer ${process.env.ADMIN_JWT}`,
  },
});
