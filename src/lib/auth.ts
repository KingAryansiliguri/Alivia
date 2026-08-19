import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { db } from "./db";

export const COOKIE = "nsi_token";
const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "nsi-dev-secret-change-me"
);

export type JwtPayload = {
  sub: string;
  role: string;
  email: string;
  name: string;
};

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export async function signToken(payload: JwtPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload as unknown as JwtPayload;
  } catch {
    return null;
  }
}

export async function getSession() {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;
  const user = await db.user.findUnique({
    where: { id: session.sub },
    include: {
      student: { include: { course: true, feeAccount: true } },
      teacher: true,
      staff: true,
    },
  });
  if (!user || !user.isActive) return null;
  const { passwordHash: _, ...safe } = user;
  return safe;
}

export async function requireUser(roles?: string[]) {
  const user = await getCurrentUser();
  if (!user) return { user: null, error: "UNAUTHENTICATED" as const };
  if (roles && !roles.includes(user.role)) {
    return { user: null, error: "FORBIDDEN" as const };
  }
  return { user, error: null };
}

export async function writeAudit(
  userId: string | null,
  action: string,
  entity: string,
  entityId?: string,
  details?: unknown
) {
  await db.auditLog.create({
    data: {
      userId: userId || undefined,
      action,
      entity,
      entityId,
      details: details ? JSON.stringify(details) : undefined,
    },
  });
}

export function publicUser<T extends { passwordHash?: string }>(user: T) {
  const { passwordHash: _p, ...rest } = user;
  return rest;
}
