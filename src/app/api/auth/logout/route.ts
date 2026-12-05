import { cookies } from "next/headers";
import { COOKIE } from "@/lib/auth";
import { json } from "@/lib/api";

export async function POST() {
  cookies().set(COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return json({ ok: true });
}
