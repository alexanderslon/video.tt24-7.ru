import { LegacyHtml } from "@/components/LegacyHtml";
import { LegacyShell } from "@/components/LegacyShell";
import { getLegacyBody, getLegacyTitle } from "@/lib/legacyHtml";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: getLegacyTitle("services"),
};

export default function ServicesPage() {
  const html = getLegacyBody("services");
  return (
    <LegacyShell>
      <LegacyHtml html={html} />
    </LegacyShell>
  );
}
