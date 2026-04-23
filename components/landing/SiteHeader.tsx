"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { clsx } from "@/lib/clsx";
import { NAV, SITE } from "@/lib/content";
import { CallButton } from "@/components/ui/CallButton";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-ink/85 backdrop-blur-lg border-b border-white/5 shadow-[0_8px_32px_-16px_rgba(0,0,0,0.6)]"
          : "bg-gradient-to-b from-ink/60 to-ink/0 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label="VIDEO24-7"
        >
          <span className="relative grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_8px_22px_-8px_rgba(6,182,212,0.7)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-white"
              aria-hidden
            >
              <rect
                x="2.5"
                y="6"
                width="14"
                height="12"
                rx="2.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M17 10l4.2-2.6c.3-.2.8 0 .8.4v8.4c0 .4-.5.6-.8.4L17 14v-4z"
                fill="currentColor"
              />
              <circle cx="9.5" cy="12" r="2.5" fill="currentColor" />
            </svg>
            <span className="absolute inset-0 rounded-xl ring-1 ring-white/15" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-white font-bold tracking-tight text-[15px] sm:text-base">
              VIDEO<span className="text-brand-300">24-7</span>
            </span>
            <span className="hidden sm:block text-[11px] text-white/50 tracking-wider uppercase">
              Технологии безопасности
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const active = item.href === pathname;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "relative px-3.5 py-2 rounded-full text-[13px] font-semibold tracking-wide uppercase transition",
                  active
                    ? "text-brand-300"
                    : "text-white/80 hover:text-white"
                )}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-brand-300" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href={SITE.phoneHref}
            className="text-white font-semibold text-[15px] tracking-wide hover:text-brand-200 transition"
          >
            {SITE.phone}
          </a>
          <CallButton variant="ghost" size="md" modalSubtitle="Перезвоним в течение 15 минут">
            Заказать звонок
          </CallButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden grid place-items-center h-10 w-10 rounded-xl bg-white/10 border border-white/15 text-white"
          aria-label="Меню"
          aria-expanded={open}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
            {open ? (
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-ink/95 backdrop-blur-lg border-t border-white/5 animate-[fadeUp_0.25s_ease-out_both]">
          <div className="px-6 py-7 flex flex-col gap-2">
            {NAV.map((item) => {
              const active = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    "px-4 py-4 rounded-2xl text-base font-semibold",
                    active
                      ? "bg-brand-600/20 text-brand-200"
                      : "text-white/85 hover:bg-white/5"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-6 pt-6 border-t border-white/10 flex flex-col gap-4">
              <a
                href={SITE.phoneHref}
                className="text-white text-xl font-bold tracking-wide"
              >
                {SITE.phone}
              </a>
              <a href={SITE.emailHref} className="text-white/70 text-sm">
                {SITE.email}
              </a>
              <div className="pt-2">
                <CallButton variant="primary" size="lg" className="w-full">
                  Заказать звонок
                </CallButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
