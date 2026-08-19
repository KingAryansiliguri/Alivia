import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppProviders } from "@/context/AppProviders";
import { INSTITUTE } from "@/lib/utils";

export const metadata: Metadata = {
  title: {
    default: `${INSTITUTE.name} | Skill. Career. Future.`,
    template: `%s | ${INSTITUTE.short} Siliguri`,
  },
  description: `${INSTITUTE.name} — ${INSTITUTE.tagline}. Hybrid (online + offline) skill and professional programmes in Siliguri, Darjeeling, West Bengal.`,
  applicationName: INSTITUTE.name,
  keywords: [
    "Northern Skill Institute Siliguri",
    "NSI Siliguri",
    "hospital management course Siliguri",
    "paramedical course Darjeeling",
    "computer course Siliguri",
  ],
  icons: { icon: "/brand/nsi-logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#0A2540",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
