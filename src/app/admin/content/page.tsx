import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ContentPage() {
  const [enquiries, events, faqs] = await Promise.all([
    db.enquiry.findMany({ orderBy: { createdAt: "desc" } }),
    db.event.findMany({ orderBy: { date: "asc" } }),
    db.fAQ.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  return (
    <div className="space-y-8">
      <section>
        <h1 className="font-display text-3xl">Website content</h1>
        <h2 className="mt-4 font-display text-xl">Enquiries</h2>
        <div className="mt-2 space-y-2">
          {enquiries.map((e) => (
            <div key={e.id} className="nsi-card p-3 text-sm">
              <b>{e.name}</b> · {e.phone} · {e.course} · {e.status}
              <p className="text-slate-500">{e.message}</p>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-display text-xl">Events ({events.length})</h2>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {events.map((e) => <li key={e.id}>{e.title}</li>)}
        </ul>
      </section>
      <section>
        <h2 className="font-display text-xl">FAQs ({faqs.length})</h2>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {faqs.map((f) => <li key={f.id}>{f.question}</li>)}
        </ul>
      </section>
    </div>
  );
}
