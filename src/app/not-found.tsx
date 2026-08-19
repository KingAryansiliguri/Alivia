import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PublicShell>
      <div className="nsi-container py-24 text-center">
        <p className="nsi-kicker">404</p>
        <h1 className="nsi-title mt-2">This page is not on the campus map</h1>
        <p className="mt-3 text-slate-500">Check the address or return to the NSI homepage.</p>
        <Button href="/" className="mt-6">Back home</Button>
      </div>
    </PublicShell>
  );
}
