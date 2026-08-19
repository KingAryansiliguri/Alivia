import { z } from "zod";
import { db } from "@/lib/db";
import { fail, json, withAuth } from "@/lib/api";
import { slugify } from "@/lib/utils";
import { writeAudit } from "@/lib/auth";

const schema = z.object({
  name: z.string().min(3),
  category: z.string().min(2),
  shortDescription: z.string().optional(),
  description: z.string().optional(),
  duration: z.string(),
  durationMonths: z.number().optional(),
  eligibility: z.string().optional(),
  type: z.string().optional(),
  fees: z.number(),
  registrationFee: z.number().optional(),
  certification: z.string().optional(),
  careerOpportunities: z.any().optional(),
  syllabus: z.any().optional(),
  internship: z.string().optional(),
  featured: z.boolean().optional(),
  seats: z.number().optional(),
  image: z.string().optional(),
  highlights: z.any().optional(),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const courses = await db.course.findMany({
    where: {
      isActive: true,
      ...(category ? { category } : {}),
      ...(q
        ? {
            OR: [{ name: { contains: q } }, { shortDescription: { contains: q } }, { category: { contains: q } }],
          }
        : {}),
    },
    orderBy: [{ featured: "desc" }, { name: "asc" }],
  });
  return json({ courses });
}

export async function POST(req: Request) {
  const { user, res } = await withAuth(["ADMIN", "STAFF"]);
  if (!user) return res;
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) return fail("Please provide course name, category, duration and fees.");
  const slug = body.slug || slugify(parsed.data.name);
  const exists = await db.course.findUnique({ where: { slug } });
  if (exists) return fail("A course with this name already exists.");
  const course = await db.course.create({
    data: {
      ...parsed.data,
      slug,
      type: parsed.data.type || "HYBRID",
      careerOpportunities: parsed.data.careerOpportunities
        ? JSON.stringify(parsed.data.careerOpportunities)
        : undefined,
      syllabus: parsed.data.syllabus ? JSON.stringify(parsed.data.syllabus) : undefined,
      highlights: parsed.data.highlights ? JSON.stringify(parsed.data.highlights) : undefined,
    },
  });
  await writeAudit(user.id, "CREATE", "Course", course.id, { name: course.name });
  return json({ course }, 201);
}
