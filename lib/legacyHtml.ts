import fs from "fs";
import path from "path";

export type LegacyPageName = "index" | "installation" | "services";

const FILE_MAP: Record<LegacyPageName, string> = {
  index: "index.html",
  installation: "installation.html",
  services: "services.html",
};

export function getLegacyBody(page: LegacyPageName): string {
  const filename = FILE_MAP[page];
  const raw = fs.readFileSync(
    path.join(process.cwd(), "legacy", filename),
    "utf8"
  );
  const bodyMatch = raw.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) {
    throw new Error(`No <body> in legacy/${filename}`);
  }
  return transformBody(bodyMatch[1]);
}

export function getLegacyTitle(page: LegacyPageName): string {
  const filename = FILE_MAP[page];
  const raw = fs.readFileSync(
    path.join(process.cwd(), "legacy", filename),
    "utf8"
  );
  const m = raw.match(/<title>([^<]*)<\/title>/i);
  return m?.[1]?.trim() || "Видеонаблюдение";
}

function transformBody(html: string): string {
  let s = html;
  s = s.replace(/images\\/gi, "/images/");
  s = s.replace(/storage\\/gi, "/storage/");
  s = s.replace(/action=['"]zakaz\.php['"]/gi, 'action="/api/zakaz"');
  s = s.replace(/action=['"]calk\.php['"]/gi, 'action="/api/calk"');
  s = s.replace(/href=['"]index\.html['"]/gi, 'href="/"');
  s = s.replace(/href=['"]installation\.html['"]/gi, 'href="/installation"');
  s = s.replace(/href=['"]services\.html['"]/gi, 'href="/services"');
  s = s.replace(
    /src=['"]images\/jquery\.fancybox\.pack\.js['"]/gi,
    'src="/images/jquery.fancybox.pack.js"'
  );
  s = s.replace(/\\/g, "/");
  return s;
}
