import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const fullName = String(data.fullName || "").trim();
    const email = String(data.email || "").trim();
    const phoneNumber = String(data.phoneNumber || "").trim();
    const password = String(data.password || "");

    if (!fullName || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Full name, email, and password are required.",
        },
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
      message: "Signup successful. You can now login.",
      data: {
        fullName,
        email,
        phoneNumber,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error?.message || "Unable to process signup." },
      { status: 500 },
    );
  }
}
