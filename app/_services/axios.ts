// TODO: Add axios instance

import { COOKIE_TOKEN_NAME } from "@constants/auth";
import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import { default as axioz } from "axios";
import { toast } from "sonner";

const axios = axioz.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor for adding auth token
axios.interceptors.request.use(
  (config) => {
    const token = CookieStore.get(COOKIE_TOKEN_NAME);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only show toast notifications on the client side
    if (typeof window !== "undefined") {
      const { response } = error;

      // Handle different error status codes
      if (response) {
        switch (response.status) {
          case 401:
            toast.error("Authentication failed. Please log in again.");
            CookieStore.remove(COOKIE_TOKEN_NAME);
            // Redirect to login page after a short delay
            setTimeout(() => {
              window.location.href = routes.auth.login;
            }, 1500);
            break;
          case 403:
            toast.error(
              response.data?.result?.detail ||
                "You don't have permission to access this resource."
            );
            break;
          case 404:
            toast.error(response.data?.message || "Resource not found.");
            break;
          case 500:
            toast.error(
              response.data?.message || "Server error. Please try again later."
            );
            break;
          default:
            toast.error(
              response.data?.message ||
                "Something went wrong. Please try again."
            );
        }
      } else if (error.request) {
        // The request was made but no response was received
        toast.error("Network error. Please check your connection.");
      } else {
        // Something happened in setting up the request
        toast.error("An error occurred. Please try again.");
      }
    } else {
      // Server-side: just log the error
      console.error("Axios error (server-side):", error);
    }

    return Promise.reject(error);
  }
);

export default axios;
