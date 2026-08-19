import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { fail, json } from "@/lib/api";
import { safeFileName } from "@/lib/utils";

const ALLOWED = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "image/jpg",
];

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return fail("Choose a file to upload.");
  if (file.size > 6 * 1024 * 1024) return fail("File must be under 6 MB.");
  if (file.type && !ALLOWED.includes(file.type)) return fail("Only JPG, PNG, WEBP or PDF files are allowed.");
  const buf = Buffer.from(await file.arrayBuffer());
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  const name = `${Date.now()}-${safeFileName(file.name || "upload.bin")}`;
  await writeFile(path.join(dir, name), buf);
  return json({ url: `/uploads/${name}` });
}
