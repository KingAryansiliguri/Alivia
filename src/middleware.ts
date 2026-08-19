import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "nsi-siliguri-dev-jwt-secret-change-in-production-2026"
);

async function session(req: NextRequest) {
  const token = req.cookies.get("nsi_token")?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as { sub: string; role: string };
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const user = await session(req);

  if (pathname.startsWith("/student")) {
    if (!user) return NextResponse.redirect(new URL("/login?next=/student/dashboard", req.url));
    if (user.role !== "STUDENT") return NextResponse.redirect(new URL("/", req.url));
  }
  if (pathname.startsWith("/teacher")) {
    if (!user) return NextResponse.redirect(new URL("/login?next=/teacher", req.url));
    if (user.role !== "TEACHER") return NextResponse.redirect(new URL("/", req.url));
  }
  if (pathname.startsWith("/admin")) {
    if (!user) return NextResponse.redirect(new URL("/login?next=/admin", req.url));
    if (!["ADMIN", "STAFF", "COUNSELLOR"].includes(user.role)) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/student/:path*", "/teacher/:path*", "/admin/:path*"],
};
