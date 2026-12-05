import { NextResponse } from "next/server";
import { getCurrentUser } from "./auth";

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export function fail(message: string, status = 400, extra?: Record<string, unknown>) {
  return NextResponse.json({ error: message, ...extra }, { status });
}

export async function withAuth(roles?: string[]) {
  const user = await getCurrentUser();
  if (!user) return { user: null, res: fail("Please sign in to continue.", 401) };
  if (roles && !roles.includes(user.role)) {
    return { user: null, res: fail("You do not have permission for this action.", 403) };
  }
  return { user, res: null };
}

export function randomToken(len = 24) {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}
