// // middleware.ts
// import { NextResponse, type NextRequest } from "next/server";

// const PUBLIC_ADMIN_PATHS = ["/admin/login"];

// export function proxy(req: NextRequest) {
//   const { pathname } = req.nextUrl;

//   // let the login page through
//   if (PUBLIC_ADMIN_PATHS.includes(pathname)) {
//     return NextResponse.next();
//   }

//   const refresh = req.cookies.get("refresh_token")?.value;
  

//   if (!refresh) {
//     return NextResponse.redirect(new URL("/admin/login?expire=true", req.url));
//   }

//   return NextResponse.next();
// }

// // runs on /admin and everything under it, nothing else
// export const config = { matcher: ["/admin", "/admin/:path*"] };



import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

const DJANGO_API_URL = process.env.DJANGO_API_URL;

const PUBLIC_ADMIN_PATHS = ["/admin/login"];

// Check whether the access token is expired.
// This only decodes the JWT payload; Django validates its signature.
function isAccessTokenExpired(token?: string): boolean {
  if (!token) return true;

  try {
    const payloadPart = token.split(".")[1];

    if (!payloadPart) return true;

    const base64 = payloadPart
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const payload = JSON.parse(atob(base64));

    const currentTime = Math.floor(Date.now() / 1000);

    // Refresh 60 seconds before actual expiry.
    return payload.exp <= currentTime + 60;
  } catch {
    return true;
  }
}

// export async function proxy(req: NextRequest) {
//   const { pathname } = req.nextUrl;

//   const accessToken = req.cookies.get("access_token")?.value;
//   const refreshToken = req.cookies.get("refresh_token")?.value;

//   // ==========================================
//   // 1. LOGIN PAGE PROTECTION
//   // ==========================================

//   if (PUBLIC_ADMIN_PATHS.includes(pathname)) {

//     // No refresh token: allow user to log in.
//     if (!refreshToken) {
//       return NextResponse.next();
//     }

//     try {
//       if (!DJANGO_API_URL) {
//         throw new Error("DJANGO_API_URL is not configured");
//       }

//       // Verify refresh token with Django.
//       const djangoResponse = await axios.post(
//         `${DJANGO_API_URL}/api/admin/refresh/access-token/`,
//         {},
//         {
//           headers: {
//             Cookie: `refresh_token=${refreshToken}`,
//             "Content-Type": "application/json",
//           },
//           timeout: 10000,
//         }
//       );

//       const newAccessToken = djangoResponse.data.access_token;

//       if (!newAccessToken) {
//         throw new Error("New access token not received");
//       }

//       // Valid refresh token: redirect to dashboard.
//       const response = NextResponse.redirect(
//         new URL("/admin/dashboard", req.url)
//       );

//       // Update access token cookie.
//       response.cookies.set("access_token", newAccessToken, {
//         httpOnly: true,
//         secure: process.env.NODE_ENV === "production",
//         sameSite: "lax",
//         path: "/",
//         maxAge: 60 * 15,
//       });

//       return response;

//     } catch (error) {
//       console.error("Login session verification failed:", error);

//       // Invalid/expired/revoked refresh token.
//       if (
//         axios.isAxiosError(error) &&
//         [400, 401].includes(error.response?.status ?? 0)
//       ) {
//         const response = NextResponse.next();

//         response.cookies.delete("access_token");
//         response.cookies.delete("refresh_token");

//         return response;
//       }

//       // Backend unavailable: allow login page,
//       // but don't delete potentially valid cookies.
//       return NextResponse.next();
//     }
//   }

//   // ==========================================
//   // 2. PROTECTED ADMIN ROUTES
//   // ==========================================

//   // Access token is valid: continue.
//   if (!isAccessTokenExpired(accessToken)) {
//     return NextResponse.next();
//   }

//   // No refresh token: redirect to login.
//   if (!refreshToken) {
//     const response = NextResponse.redirect(
//       new URL("/admin/login?expire=true", req.url)
//     );

//     response.cookies.delete("access_token");
//     response.cookies.delete("refresh_token");

//     return response;
//   }

//   try {
//     if (!DJANGO_API_URL) {
//       throw new Error("DJANGO_API_URL is not configured");
//     }

//     // Refresh access token through Django.
//     const djangoResponse = await axios.post(
//       `${DJANGO_API_URL}/api/admin/refresh/access-token/`,
//       {},
//       {
//         headers: {
//           Cookie: `refresh_token=${refreshToken}`,
//           "Content-Type": "application/json",
//         },
//         timeout: 10000,
//       }
//     );

//     const newAccessToken = djangoResponse.data.access_token;

//     if (!newAccessToken) {
//       throw new Error("New access token not received");
//     }

//     // Update incoming request cookie.
//     req.cookies.set("access_token", newAccessToken);

//     // Forward updated cookies to Next.js rendering.
//     const requestHeaders = new Headers(req.headers);

//     const updatedCookieHeader = req.cookies
//       .getAll()
//       .map((cookie) => `${cookie.name}=${cookie.value}`)
//       .join("; ");

//     requestHeaders.set("cookie", updatedCookieHeader);

//     const response = NextResponse.next({
//       request: {
//         headers: requestHeaders,
//       },
//     });

//     // Update browser cookie.
//     response.cookies.set("access_token", newAccessToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "lax",
//       path: "/",
//       maxAge: 60 * 15,
//     });

//     return response;

//   } catch (error) {
//     console.error("Access token refresh failed:", error);

//     const response = NextResponse.redirect(
//       new URL("/admin/login?expire=true", req.url)
//     );

//     response.cookies.delete("access_token");
//     response.cookies.delete("refresh_token");

//     return response;
//   }
// }


export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const accessToken = req.cookies.get("access_token")?.value;
  const refreshToken = req.cookies.get("refresh_token")?.value;
  
//  LOGIN PAGE PROTECTION

if (PUBLIC_ADMIN_PATHS.includes(pathname)) {

  // CASE 1: Access token is still valid.
  if (!isAccessTokenExpired(accessToken)) {
    return NextResponse.redirect(
      new URL("/admin/dashboard", req.url)
    );
  }

  // CASE 2: Access token is expired/missing.
  // Check whether refresh token exists.
  if (!refreshToken) {
    return NextResponse.next();
  }

  // CASE 3: Access token expired, but refresh token exists.
  try {
    if (!DJANGO_API_URL) {
      throw new Error("DJANGO_API_URL is not configured");
    }

    const djangoResponse = await axios.post(
      `${DJANGO_API_URL}/api/admin/refresh/access-token/`,
      {},
      {
        headers: {
          Cookie: `refresh_token=${refreshToken}`,
        },
        timeout: 10000,
      }
    );

    const newAccessToken = djangoResponse.data.access_token;

    if (!newAccessToken) {
      throw new Error("New access token not received");
    }

    const response = NextResponse.redirect(
      new URL("/admin/dashboard", req.url)
    );

    response.cookies.set("access_token", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15,
    });

    return response;

  } catch (error) {
    console.error("Login session verification failed:", error);

    if (
      axios.isAxiosError(error) &&
      [400, 401].includes(error.response?.status ?? 0)
    ) {
      const response = NextResponse.next();

      response.cookies.delete("access_token");
      response.cookies.delete("refresh_token");

      return response;
    }

    return NextResponse.next();
  }
}

  // PROTECTED ADMIN ROUTES


  // Access token is valid: continue.
  if (!isAccessTokenExpired(accessToken)) {
    return NextResponse.next();
  }

  // No refresh token: redirect to login.
  if (!refreshToken) {
    const response = NextResponse.redirect(
      new URL("/admin/login?expire=true", req.url)
    );

    response.cookies.delete("access_token");
    response.cookies.delete("refresh_token");

    return response;
  }

  try {
    if (!DJANGO_API_URL) {
      throw new Error("DJANGO_API_URL is not configured");
    }

    // Refresh access token through Django.
    const djangoResponse = await axios.post(
      `${DJANGO_API_URL}/api/admin/refresh/access-token/`,
      {},
      {
        headers: {
          Cookie: `refresh_token=${refreshToken}`,
          "Content-Type": "application/json",
        },
        timeout: 10000,
      }
    );

    const newAccessToken = djangoResponse.data.access_token;

    if (!newAccessToken) {
      throw new Error("New access token not received");
    }

    // Update incoming request cookie.
    req.cookies.set("access_token", newAccessToken);

    // Forward updated cookies to Next.js rendering.
    const requestHeaders = new Headers(req.headers);

    const updatedCookieHeader = req.cookies
      .getAll()
      .map((cookie) => `${cookie.name}=${cookie.value}`)
      .join("; ");

    requestHeaders.set("cookie", updatedCookieHeader);

    const response = NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });

    // Update browser cookie.
    response.cookies.set("access_token", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15,
    });

    return response;

  } catch (error) {
    console.error("Access token refresh failed:", error);

    const response = NextResponse.redirect(
      new URL("/admin/login?expire=true", req.url)
    );

    response.cookies.delete("access_token");
    response.cookies.delete("refresh_token");

    return response;
  }
}


// Run only for admin routes.
export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
