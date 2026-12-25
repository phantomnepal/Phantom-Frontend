import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  try {
    const cookieStore = await cookies();

    // Delete access token
    cookieStore.delete("access_token");

    // Delete refresh token
    cookieStore.delete("refresh_token");

    return NextResponse.json(
      {
        message: "Logged out successfully",
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Logout error:", error);

    return NextResponse.json(
      { message: "Logout failed" },
      { status: 500 }
    );
  }
}