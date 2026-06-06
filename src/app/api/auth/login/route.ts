import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const email = String(data.email || "").trim();
    const password = String(data.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required." },
        { status: 400 },
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password must be at least 6 characters." },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Login successful. Welcome back!",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Unable to process login." },
      { status: 500 },
    );
  }
}
