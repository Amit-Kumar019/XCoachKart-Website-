import { NextResponse } from "next/server";
import { signUpSchema } from "@/lib/zod-schemas";
import { getUserByEmail, createUser, hashPassword } from "@/lib/db-sim";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validationResult = signUpSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          success: false, 
          error: "Validation failed", 
          details: validationResult.error.flatten().fieldErrors 
        },
        { status: 400 }
      );
    }
    
    const { fullName, email, phoneNumber, password } = validationResult.data;
    
    // Check if user exists
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "An account with this email already exists." },
        { status: 409 }
      );
    }
    
    // Hash password and save user
    const passwordHash = hashPassword(password);
    await createUser({ fullName, email, phoneNumber }, passwordHash);
    
    return NextResponse.json(
      { success: true, message: "User registered successfully." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 }
    );
  }
}
