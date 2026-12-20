import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  const response = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: String(email || "").trim(), password: String(password || ""), returnSecureToken: true }),
  });
  if (!response.ok) return NextResponse.json({ error: "Email or password is wrong." }, { status: 401 });
  const result = await response.json();
  const out = NextResponse.json({ ok: true });
  out.cookies.set("firebase_token", result.idToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 3600 });
  return out;
}
