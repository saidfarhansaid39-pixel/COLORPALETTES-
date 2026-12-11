import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { createSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = `${process.env.APP_URL ?? "http://localhost:3000"}/auth/google/callback`;

export async function GET(request: NextRequest) {
  if (!CLIENT_ID || !CLIENT_SECRET) {
    return NextResponse.redirect(
      new URL("/login?error=google_unavailable", request.url),
    );
  }

  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state");
  const error = request.nextUrl.searchParams.get("error");

  if (error || !code) {
    return NextResponse.redirect(
      new URL(`/login?error=${error ?? "google_failed"}`, request.url),
    );
  }

  const cookieStore = await cookies();
  const savedState = cookieStore.get("oauth_state")?.value;
  cookieStore.delete("oauth_state");
  if (!state || state !== savedState) {
    return NextResponse.redirect(
      new URL("/login?error=invalid_state", request.url),
    );
  }

  let tokens: {
    access_token: string;
    id_token?: string;
  };
  try {
    const res = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: REDIRECT_URI,
        grant_type: "authorization_code",
      }),
    });
    if (!res.ok) {
      return NextResponse.redirect(
        new URL("/login?error=token_failed", request.url),
      );
    }
    tokens = await res.json();
  } catch {
    return NextResponse.redirect(
      new URL("/login?error=token_failed", request.url),
    );
  }

  let profile: {
    sub?: string;
    email?: string;
    name?: string;
  };
  try {
    const res = await fetch(
      "https://openidconnect.googleapis.com/v1/userinfo",
      {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      },
    );
    if (!res.ok) {
      return NextResponse.redirect(
        new URL("/login?error=profile_failed", request.url),
      );
    }
    profile = await res.json();
  } catch {
    return NextResponse.redirect(
      new URL("/login?error=profile_failed", request.url),
    );
  }

  const email = profile.email?.toLowerCase();
  if (!email) {
    return NextResponse.redirect(
      new URL("/login?error=no_email", request.url),
    );
  }

  let user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    let username = (profile.name ?? email.split("@")[0])
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "")
      .slice(0, 24);
    if (!username) username = email.split("@")[0].slice(0, 24);

    const taken = await prisma.user.findFirst({
      where: { username },
      select: { id: true },
    });
    if (taken) {
      username = `${username}${Math.floor(1000 + Math.random() * 9000)}`;
    }

    user = await prisma.user.create({
      data: { username, email, googleId: profile.sub },
    });
  }

  await createSession(user.id);
  return NextResponse.redirect(new URL("/profile", request.url));
}
