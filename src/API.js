// Backend API base URL.
// Browser: NEXT_PUBLIC_API_URL (public domain).
// Server (SSR): API_INTERNAL_URL set ho to seedha same-machine backend ko call
//   karo (jaise http://127.0.0.1:5000/api) — internet/DNS/SSL ka round trip
//   bachta hai aur TIMEOUT_ERR khatam. Set na ho to public URL hi use hoga.
const PUBLIC_API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const API_URL =
  typeof window === "undefined" && process.env.API_INTERNAL_URL
    ? process.env.API_INTERNAL_URL
    : PUBLIC_API_URL;
