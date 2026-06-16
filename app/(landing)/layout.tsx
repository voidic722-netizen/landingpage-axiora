import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function LandingLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return <>{children}</>;
}