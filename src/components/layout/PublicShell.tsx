import { PublicFooter } from "./PublicFooter";
import { PublicHeader } from "./PublicHeader";
import { WhatsAppButton } from "./WhatsAppButton";

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-nsi-paper dark:bg-[#07111c]">
      <PublicHeader />
      {children}
      <PublicFooter />
      <WhatsAppButton />
    </div>
  );
}
