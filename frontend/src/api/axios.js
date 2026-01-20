import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true,
  timeout: 15000 // ⏱ avoid hanging requests
});

/* =====================================================
   🔥 REQUEST INTERCEPTOR – attach JWT
   ===================================================== */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 🚨 IMPORTANT
    // Never manually set Content-Type for FormData
    // Browser will set correct multipart boundary
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =====================================================
   🚨 RESPONSE INTERCEPTOR – debug & auth handling
   ===================================================== */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        "API ERROR:",
        error.response.status,
        error.response.config.url,
        error.response.data
      );

      // 🔐 Token expired / unauthorized
      if (error.response.status === 401) {
        localStorage.removeItem("token");
        // optional redirect
        // window.location.href = "/login";
      }
    } else {
      console.error("NETWORK ERROR:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
