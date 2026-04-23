import Link from "next/link";
import { NAV, SITE } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-[#060b17] text-white/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700">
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
            </span>
            <span className="text-white font-bold text-base tracking-tight">
              VIDEO<span className="text-brand-300">24-7</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Системы видеонаблюдения, монтаж и сервис в Новокузнецке и
            Кемеровской области. Работаем с 2012 года.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-white/45 font-semibold">
            Разделы
          </div>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="text-white/75 hover:text-brand-200 transition"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-white/45 font-semibold">
            Контакты
          </div>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href={SITE.phoneHref}
                className="text-white font-semibold text-lg hover:text-brand-200 transition"
              >
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={SITE.emailHref}
                className="text-white/75 hover:text-brand-200 transition"
              >
                {SITE.email}
              </a>
            </li>
            <li className="text-white/60">{SITE.address}</li>
            <li className="text-white/50">{SITE.worktime}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <div>
            © {new Date().getFullYear()} VIDEO24-7. Технологии безопасности.
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 hover:text-white/80 transition"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden>
              <path
                d="M7 14l5-5 5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Наверх
          </a>
        </div>
      </div>
    </footer>
  );
}
