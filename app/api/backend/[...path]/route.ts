import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import axios from "axios";

const DJANGO_API_URL = process.env.DJANGO_API_URL;

type RouteContext = {
  params: Promise<{
    path: string[];
  }>;
};

async function handler(request: NextRequest, context: RouteContext) {
  try {
    // 1. Read tokens from HttpOnly cookies
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("access_token")?.value;
    const refreshToken = cookieStore.get("refresh_token")?.value;

    if (!DJANGO_API_URL) {
      return NextResponse.json(
        { message: "Django API URL is not configured" },
        { status: 500 },
      );
    }

    // 2. Get dynamic route path
    const { path } = await context.params;

    const backendPath = path.map(encodeURIComponent).join("/");

    // 3. Construct Django API URL
    const incomingUrl = new URL(request.url);

    const targetUrl = `${DJANGO_API_URL.replace(/\/+$/, "")}/api/${backendPath}/`;

    // 4. Prepare request headers
    const headers: Record<string, string> = {
      Accept: "application/json",
    };

    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`;
    }
    // forward the refresh token as the cookie in the header for django 
    if (refreshToken) {
      headers.Cookie = `refresh_token=${refreshToken}`;
    }

    const contentType = request.headers.get("content-type");

    if (contentType) {
      headers["Content-Type"] = contentType;
    }

    // 5. Read request body
    const body = ["GET", "HEAD"].includes(request.method)
      ? undefined
      : await request.arrayBuffer();

    // 6. Call Django API using Axios
    const response = await axios({
      method: request.method,
      url: targetUrl,
      params: Object.fromEntries(incomingUrl.searchParams),
      headers,
      data: body,
    });

    // 7. Return Django response to frontend
    return NextResponse.json(response.data, {
      status: response.status,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    // 8. Handle Django API errors
    if (axios.isAxiosError(error)) {
      console.error("Django API error:", error.response?.data);

      return NextResponse.json(
        error.response?.data || {
          message: "Backend API request failed",
        },
        {
          status: error.response?.status || 502,
        },
      );
    }

    console.error("BFF Handler Error:", error);

    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}

// 9. Supported HTTP methods
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const HEAD = handler;
