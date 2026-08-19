import Link from "next/link";
import { INSTITUTE } from "@/lib/utils";
import { Logo } from "./Logo";
import { Facebook, Instagram, Linkedin, Youtube, Mail, MapPin, Phone } from "lucide-react";

export function PublicFooter() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-nsi-ink text-slate-300">
      <div className="nsi-container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {INSTITUTE.tagline}. Hybrid skill education from the gateway of North-East India.
          </p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-nsi-sand">{INSTITUTE.subbrand}</p>
          <div className="mt-4 flex gap-2">
            {[
              [INSTITUTE.socials.facebook, Facebook],
              [INSTITUTE.socials.instagram, Instagram],
              [INSTITUTE.socials.youtube, Youtube],
              [INSTITUTE.socials.linkedin, Linkedin],
            ].map(([href, Icon]) => (
              <a
                key={String(href)}
                href={String(href)}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/5 hover:bg-white/10"
                target="_blank"
                rel="noreferrer"
              >
                {/* @ts-expect-error lucide */}
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Academics</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/courses" className="hover:text-white">All courses</Link></li>
            <li><Link href="/admission/apply" className="hover:text-white">Apply now</Link></li>
            <li><Link href="/admission/track" className="hover:text-white">Track application</Link></li>
            <li><Link href="/prospectus" className="hover:text-white">Prospectus</Link></li>
            <li><Link href="/compare" className="hover:text-white">Compare courses</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Campus</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/events" className="hover:text-white">Events</Link></li>
            <li><Link href="/gallery" className="hover:text-white">Gallery</Link></li>
            <li><Link href="/career" className="hover:text-white">Placements</Link></li>
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/verify" className="hover:text-white">Verify certificate</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-nsi-gold" />{INSTITUTE.address}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 text-nsi-gold" />{INSTITUTE.phone}</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 text-nsi-gold" />{INSTITUTE.email}</li>
            <li className="text-slate-400">{INSTITUTE.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {INSTITUTE.name}. All rights reserved. Student data is processed under NSI privacy policy.
      </div>
    </footer>
  );
}
