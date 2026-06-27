import { SignJWT, jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "xcoachkart_fallback_secret_key_1234567890_super_secret"
);

export async function signJWT(payload: { id: string; email: string; fullName: string }): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(SECRET);
}

export async function verifyJWT(token: string): Promise<{ id: string; email: string; fullName: string } | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as { id: string; email: string; fullName: string };
  } catch (error) {
    return null;
  }
}
