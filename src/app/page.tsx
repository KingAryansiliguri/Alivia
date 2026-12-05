import Link from "next/link";
import { db } from "@/lib/db";
import { PublicShell } from "@/components/layout/PublicShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { INSTITUTE, inr, parseJson } from "@/lib/utils";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Globe2,
  GraduationCap,
  HeartPulse,
  Laptop,
  MapPin,
  Quote,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [courses, notices, events, testimonials, offer] = await Promise.all([
    db.course.findMany({ where: { isActive: true, featured: true }, take: 6, orderBy: { enrolled: "desc" } }),
    db.notice.findMany({ orderBy: [{ isPinned: "desc" }, { createdAt: "desc" }], take: 4 }),
    db.event.findMany({ orderBy: { date: "asc" }, take: 3 }),
    db.testimonial.findMany({ take: 4 }),
    db.setting.findUnique({ where: { key: "offer_banner" } }),
  ]);

  const stats = [
    { label: "Active learners", value: "850+", icon: Users },
    { label: "Skill programmes", value: "14+", icon: BookOpen },
    { label: "Industry mentors", value: "28", icon: GraduationCap },
    { label: "Placement partners", value: "40+", icon: Building2 },
  ];

  const why = [
    { icon: HeartPulse, title: "Healthcare-ready labs", text: "Skills labs and hospital-tied practicals for paramedical and hospital management students." },
    { icon: Laptop, title: "Online + offline", text: "Attend theory from home and come to Baghajatin Colony for practicals, exams and mentoring." },
    { icon: ShieldCheck, title: "Verified certificates", text: "Every NSI certificate carries a number and QR code the public can verify." },
    { icon: Globe2, title: "Languages that include you", text: "English classrooms with Hindi and Bengali support — built for North Bengal." },
  ];

  const cats = [
    { name: "Hospital Management", icon: Building2, href: "/courses?category=Hospital%20Management" },
    { name: "Paramedical", icon: Stethoscope, href: "/courses?category=Paramedical%20Courses" },
    { name: "Computer & IT", icon: Laptop, href: "/courses?category=Computer%20Courses" },
    { name: "Healthcare Skills", icon: HeartPulse, href: "/courses?category=Healthcare%20Skills" },
  ];

  return (
    <PublicShell>
      {offer?.value ? (
        <div className="bg-nsi-gold px-4 py-2 text-center text-xs font-semibold text-nsi-ink sm:text-sm">
          {offer.value}
        </div>
      ) : null}

      <section className="relative isolate overflow-hidden">
        <img src="/brand/hero-campus.jpg" alt="NSI Siliguri campus" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-nsi-hero" />
        <div className="nsi-container relative grid min-h-[78vh] items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-rise text-white">
            <p className="nsi-kicker text-nsi-sand">{INSTITUTE.city} · {INSTITUTE.district} · {INSTITUTE.state}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              Northern Skill Institute
              <span className="block text-nsi-sand">Siliguri</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-white/80 sm:text-lg">{INSTITUTE.tagline}</p>
            <p className="mt-2 text-sm text-white/70">
              College courses (UG & PG), paramedical, computer & IT, skill development, spoken English and job-oriented training — a unit of The Voice of Siliguri & Darjeeling News.
            </p>
            <form action="/courses" className="mt-6 flex max-w-lg items-center gap-2 rounded-2xl bg-white p-1.5 shadow-lift">
              <Search className="ml-3 h-4 w-4 text-slate-400" />
              <input name="q" placeholder="Search Hospital Management, DMLT, DCA…" className="h-11 flex-1 bg-transparent text-sm text-nsi-navy outline-none" />
              <Button type="submit" size="md">Search</Button>
            </form>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/admission/apply" variant="gold" size="lg">
                Apply Now <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/courses" variant="outline" size="lg" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                Explore Courses
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-white/70">
              <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-nsi-gold" /> Baghajatin Colony, Siliguri</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-nsi-gold" /> {INSTITUTE.hours}</span>
              <span className="inline-flex items-center gap-1"><Sparkles className="h-3.5 w-3.5 text-nsi-gold" /> Hybrid batches open</span>
            </div>
          </div>
          <div className="hidden animate-rise lg:block">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nsi-sand">Admission desk</p>
              <p className="mt-2 font-display text-2xl text-white">Start in three steps</p>
              <ol className="mt-4 space-y-3 text-sm text-white/80">
                {[
                  "Choose a course and check eligibility",
                  "Submit documents — get an application number",
                  "Pay fees online and join your first class",
                ].map((s, i) => (
                  <li key={s} className="flex gap-3 rounded-2xl bg-black/20 px-3 py-3">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-nsi-gold text-xs font-bold text-nsi-ink">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <Button href="/enquiry" variant="secondary" className="mt-5 w-full">Talk to a counsellor</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="nsi-container -mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="nsi-card flex items-center gap-3 p-4">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-nsi-ice text-nsi-blue">
              <s.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-2xl font-semibold">{s.value}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="nsi-container mt-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="nsi-kicker">Programmes</p>
            <h2 className="nsi-title mt-1">Featured courses</h2>
          </div>
          <Button href="/courses" variant="ghost">View all <ArrowRight className="h-4 w-4" /></Button>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <Link key={c.id} href={`/courses/${c.slug}`} className="nsi-card group overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
              <div className="relative h-40 overflow-hidden">
                <img src={c.image || "/brand/hero-campus.jpg"} alt={c.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute left-3 top-3 flex gap-2">
                  <Badge tone="gold">{c.category.split(" ")[0]}</Badge>
                  <Badge tone="teal">{c.type === "HYBRID" ? "Online + Offline" : c.type}</Badge>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold leading-snug">{c.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">{c.shortDescription}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="font-semibold text-nsi-blue">{inr(c.fees)}</span>
                  <span className="text-slate-500">{c.duration}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="nsi-container mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cats.map((c) => (
          <Link key={c.name} href={c.href} className="nsi-card flex items-center gap-3 p-4 transition hover:border-nsi-teal/40">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-nsi-navy text-white">
              <c.icon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold">{c.name}</p>
              <p className="text-xs text-slate-500">Browse programmes</p>
            </div>
          </Link>
        ))}
      </section>

      <section className="mt-16 bg-nsi-navy text-white">
        <div className="nsi-container grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <p className="nsi-kicker text-nsi-sand">Why NSI</p>
            <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">Empowering futures, building careers</h2>
            <p className="mt-3 text-white/70">
              Northern Skill Institute, Siliguri — your gateway to higher education and professional skills. Quality classrooms, experienced faculty and placement support from Baghajatin Colony.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {["Quality education & experienced faculty", "Career-focused UG, PG and skill courses", "100% placement support", "Affordable fees • practical training"].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-nsi-gold" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {why.map((w) => (
              <div key={w.title} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <w.icon className="h-5 w-5 text-nsi-gold" />
                <p className="mt-3 font-semibold">{w.title}</p>
                <p className="mt-1 text-sm text-white/65">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="nsi-container mt-16 grid gap-6 lg:grid-cols-2">
        <div>
          <p className="nsi-kicker">Campus pulse</p>
          <h2 className="nsi-title mt-1">Latest notices</h2>
          <div className="mt-5 space-y-3">
            {notices.map((n) => (
              <Link key={n.id} href="/notices" className="nsi-card block p-4 hover:shadow-lift">
                <div className="flex items-center gap-2">
                  {n.isPinned ? <Badge tone="gold">Pinned</Badge> : null}
                  <Badge tone="blue">{n.category || "General"}</Badge>
                </div>
                <p className="mt-2 font-semibold">{n.title}</p>
                <p className="mt-1 line-clamp-2 text-sm text-slate-500">{n.content}</p>
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="nsi-kicker">Admission offers</p>
          <h2 className="nsi-title mt-1">Upcoming & offers</h2>
          <div className="mt-5 space-y-3">
            <div className="rounded-2xl bg-gradient-to-br from-teal-700 to-nsi-navy p-5 text-white shadow-card">
              <p className="text-xs uppercase tracking-[0.2em] text-nsi-sand">Admissions open</p>
              <p className="mt-2 font-display text-2xl">UG, PG, paramedical & skill courses</p>
              <p className="mt-2 text-sm text-white/75">Affordable fees, practical training and placement support. Call or WhatsApp {INSTITUTE.whatsapp}.</p>
              <Button href="/admission/apply" variant="gold" className="mt-4">Claim offer</Button>
            </div>
            {events.map((e) => (
              <div key={e.id} className="nsi-card p-4">
                <p className="text-xs font-semibold text-nsi-teal">{new Date(e.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })} · {e.venue}</p>
                <p className="mt-1 font-semibold">{e.title}</p>
                <p className="text-sm text-slate-500">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="nsi-container mt-16">
        <p className="nsi-kicker">Voices</p>
        <h2 className="nsi-title mt-1">Student success</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.id} className="nsi-card p-5">
              <Quote className="h-5 w-5 text-nsi-gold" />
              <blockquote className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">“{t.quote}”</blockquote>
              <figcaption className="mt-4">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-slate-500">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="nsi-container mt-16 overflow-hidden rounded-3xl bg-nsi-cream p-8 dark:bg-slate-900 md:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <Award className="h-8 w-8 text-nsi-gold" />
            <h2 className="mt-3 font-display text-3xl font-semibold">Online + Offline learning, one student ID</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              Stream lectures, download notes, sit timed quizzes, mark attendance on campus and pay fees — all inside the NSI app. Teachers upload the same day. Parents can follow notices without another login maze.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/register">Create student account</Button>
              <Button href="/login" variant="outline">Already enrolled? Login</Button>
            </div>
          </div>
          <img src="/courses/hospital-mgmt.jpg" alt="Learning at NSI" className="h-64 w-full rounded-2xl object-cover shadow-lift" />
        </div>
      </section>

      <section className="nsi-container mt-16 mb-8 rounded-3xl border border-nsi-mist bg-white p-8 dark:border-white/10 dark:bg-slate-900">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="nsi-kicker">Visit / call</p>
            <h2 className="mt-2 font-display text-2xl font-semibold">Talk to admissions</h2>
            <p className="mt-2 text-sm text-slate-500">{INSTITUTE.address}</p>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Phone</p>
            <p>{INSTITUTE.phone}</p>
            <p className="mt-3 font-semibold">WhatsApp</p>
            <p>{INSTITUTE.whatsapp}</p>
          </div>
          <div className="text-sm">
            <p className="font-semibold">Email</p>
            <p>{INSTITUTE.email}</p>
            <p className="mt-3 font-semibold">Hours</p>
            <p>{INSTITUTE.hours}</p>
            <Button href="/contact" className="mt-4" variant="secondary">Open contact page</Button>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
