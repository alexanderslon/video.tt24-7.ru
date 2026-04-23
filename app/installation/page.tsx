import { LegacyHtml } from "@/components/LegacyHtml";
import { LegacyShell } from "@/components/LegacyShell";
import { getLegacyBody, getLegacyTitle } from "@/lib/legacyHtml";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: getLegacyTitle("installation"),
};

export default function InstallationPage() {
  const html = getLegacyBody("installation");
  return (
    <LegacyShell>
      <LegacyHtml html={html} />
    </LegacyShell>
  );
}
