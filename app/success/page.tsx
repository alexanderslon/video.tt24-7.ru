import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Заявка принята",
};

export default function SuccessPage() {
  return (
    <main className="min-h-screen grid place-items-center px-5 py-12 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,_rgba(8,145,178,0.18),_transparent_55%),_linear-gradient(180deg,_#f8fafc_0%,_#e2e8f0_100%)]">
      <div className="w-full max-w-xl bg-white rounded-3xl border border-line shadow-[0_12px_40px_-16px_rgba(8,47,73,0.25)] px-8 sm:px-10 py-12 text-center">
        <div className="mx-auto mb-6 h-16 w-16 rounded-full grid place-items-center bg-brand-50 text-brand-600 ring-8 ring-brand-50/60">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-8 w-8"
            aria-hidden
          >
            <path
              d="M5 12.5l4.5 4.5L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight">
          Заявка принята
        </h1>
        <p className="mt-3 text-base text-muted leading-relaxed">
          В ближайшее время с вами свяжется оператор для уточнения деталей.
          Пожалуйста, держите телефон под рукой.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 transition"
        >
          Вернуться на сайт
        </Link>
      </div>
    </main>
  );
}
