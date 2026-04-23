"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PhoneIcon, MenuIcon, CloseIcon } from "@/components/home/Icons";
import { useCallback_ } from "@/components/home/CallbackModalProvider";

const nav = [
  { href: "/", label: "Видеонаблюдение" },
  { href: "/installation", label: "Монтаж ОПС" },
  { href: "/services", label: "Обслуживание ОПС" },
];

export function Nav({ active = "/" }: { active?: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open } = useCallback_();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-night-950/85 backdrop-blur-xl border-b border-white/5"
          : "bg-gradient-to-b from-night-950/80 to-transparent"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 md:h-18">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-[0_8px_24px_-8px_rgba(34,211,238,0.6)]">
            <span className="absolute inset-[3px] rounded-[9px] bg-night-950" />
            <span className="relative block h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_0_3px_rgba(34,211,238,0.25)]" />
          </span>
          <span className="text-[17px] font-bold tracking-tight text-white">
            VIDEO<span className="text-brand-400">24</span>-7
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => {
            const isActive = active === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 text-[13.5px] font-medium tracking-wide transition-colors rounded-lg ${
                  isActive
                    ? "text-brand-300"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+73843209707"
            className="hidden sm:flex items-center gap-2 text-[14px] font-semibold text-white tracking-tight hover:text-brand-300 transition"
          >
            <PhoneIcon className="h-4 w-4 text-brand-400" />
            <span className="hidden md:inline">+7 (3843) 209-707</span>
            <span className="md:hidden">209-707</span>
          </a>
          <button
            type="button"
            onClick={() => open({ source: "Шапка — заказать звонок" })}
            className="hidden md:inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-semibold text-white transition hover:bg-white/10 hover:border-brand-400/50"
          >
            Заказать звонок
          </button>
          <button
            type="button"
            aria-label="Меню"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
          >
            {mobileOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/5 bg-night-900/95 backdrop-blur-xl">
          <div className="container-page py-4 flex flex-col gap-1">
            {nav.map((item) => {
              const isActive = active === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-3 text-[14px] font-medium transition ${
                    isActive
                      ? "bg-brand-400/10 text-brand-300"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                open({ source: "Мобильное меню — заказать звонок" });
              }}
              className="mt-2 rounded-full bg-gradient-to-r from-brand-600 to-brand-400 px-4 py-3 text-center text-sm font-semibold text-night-950"
            >
              Заказать звонок
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
