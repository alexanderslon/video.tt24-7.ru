"use client";

import { useEffect } from "react";
import { DeferredScripts } from "@/components/DeferredScripts";

/**
 * Обёртка для legacy-страниц (/installation, /services).
 * Подкидывает <link> на старые стили и на время жизни страницы
 * заставляет body выглядеть как в legacy-макете (сбрасываем тёмную тему).
 */
export function LegacyShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const body = document.body;
    const prevBg = body.style.background;
    const prevColor = body.style.color;
    body.style.background = "#fff";
    body.style.color = "#333";
    body.classList.add("legacy-body");
    return () => {
      body.style.background = prevBg;
      body.style.color = prevColor;
      body.classList.remove("legacy-body");
    };
  }, []);

  return (
    <>
      {/* eslint-disable @next/next/no-css-tags -- legacy стили отдаются из public/ */}
      <link rel="stylesheet" href="/images/css/template.css" />
      <link rel="stylesheet" href="/images/jquery.fancybox.css" />
      <link rel="stylesheet" href="/style.css" />
      <link rel="stylesheet" href="/images/style.css" />
      {/* eslint-enable @next/next/no-css-tags */}
      {children}
      <DeferredScripts />
    </>
  );
}
