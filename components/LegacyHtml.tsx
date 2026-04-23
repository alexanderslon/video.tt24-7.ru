"use client";

import { useEffect, useRef } from "react";

/**
 * HTML в DOM с первого ответа (SEO), затем переинициализация <script>
 * (innerHTML не исполняет скрипты при вставке).
 */
export function LegacyHtml({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.querySelectorAll("script").forEach((oldScript) => {
      const s = document.createElement("script");
      [...oldScript.attributes].forEach((attr) => {
        s.setAttribute(attr.name, attr.value);
      });
      s.textContent = oldScript.textContent;
      oldScript.replaceWith(s);
    });
  }, [html]);

  return (
    <div
      ref={ref}
      className="legacy-root"
      dangerouslySetInnerHTML={{ __html: html }}
      suppressHydrationWarning
    />
  );
}
