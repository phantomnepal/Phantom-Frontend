
import "server-only";

import axios from "axios";
import { cookies } from "next/headers";

const apiBff = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    Accept: "application/json",
  },
  timeout: 15000,
});

// Attach the browser's HttpOnly access token
// to every server-side request sent to the Next.js BFF.
apiBff.interceptors.request.use(async (config) => {
  const cookieStore = await cookies();

  const accessToken = cookieStore.get("access_token")?.value;

  if (accessToken) {
    config.headers.set(
      "Cookie",
      `access_token=${accessToken}`
    );
  }

  return config;
});

export default apiBff;
