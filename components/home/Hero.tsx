"use client";

import { useCallback_ } from "@/components/home/CallbackModalProvider";
import {
  ArrowDownIcon,
  MailIcon,
  SparkleIcon,
  ShieldIcon,
} from "@/components/home/Icons";

export function Hero() {
  const { open } = useCallback_();

  return (
    <section className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32">
      {/* фоновое видео */}
      <div className="absolute inset-0 -z-10">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/images/img/.thumbs/preview1920x925_bg1.jpeg"
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        >
          <source src="/images/img/header.mp4" type="video/mp4" />
        </video>
        {/* лёгкий тонирующий слой, чтобы текст читался, но видео оставалось выразительным */}
        <div className="absolute inset-0 bg-gradient-to-r from-night-950/85 via-night-950/45 to-night-950/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-night-950/40 via-transparent to-night-950" />
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              "linear-gradient(rgba(34,211,238,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.07) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            animation: "grid-shift 20s linear infinite",
          }}
        />
        {/* scan-line */}
        <div className="pointer-events-none absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-400/70 to-transparent blur-[1px]"
          style={{ animation: "scan 6s linear infinite" }}
        />
      </div>

      <div className="container-page relative">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-3.5 py-1.5 text-[12.5px] font-medium tracking-wider uppercase text-brand-200 backdrop-blur-sm">
          <SparkleIcon className="h-3.5 w-3.5" />
          Новокузнецк · Кемеровская область
        </div>

        <h1 className="mt-6 max-w-4xl text-[40px] leading-[1.05] font-black tracking-tight text-white sm:text-[54px] lg:text-[68px]">
          Видеонаблюдение{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-brand-300 via-brand-400 to-brand-300 bg-clip-text text-transparent">
              под ключ
            </span>
            <span className="absolute left-0 right-0 -bottom-2 h-[3px] bg-gradient-to-r from-transparent via-brand-400 to-transparent" />
          </span>
          <br className="hidden sm:block" /> для дома, офиса и бизнеса
        </h1>

        <p className="mt-7 max-w-2xl text-[17px] leading-relaxed text-slate-300 sm:text-[18px]">
          Продажа и установка IP и аналоговых систем. Бесплатный выезд
          специалиста, монтаж за 24 часа, гарантия на работы 1 год.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={() =>
              open({
                title: "Заявка на консультацию",
                source: "Герой — оставить заявку",
              })
            }
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-brand-500 to-brand-300 px-7 py-4 text-[14.5px] font-bold text-night-950 shadow-[0_20px_50px_-15px_rgba(34,211,238,0.6)] transition hover:shadow-[0_28px_70px_-15px_rgba(34,211,238,0.75)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Оставить заявку</span>
          </button>
          <a
            href="#calculator"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-[14.5px] font-semibold text-white backdrop-blur-sm transition hover:border-brand-400/40 hover:bg-white/10"
          >
            Рассчитать стоимость
            <ArrowDownIcon className="h-4 w-4" />
          </a>
          <a
            href="mailto:video24-7@inbox.ru"
            className="hidden sm:inline-flex items-center gap-2 text-[13.5px] text-slate-300 hover:text-brand-300 transition"
          >
            <MailIcon className="h-4 w-4" />
            video24-7@inbox.ru
          </a>
        </div>

        {/* фишки */}
        <div className="mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: "Скрытый монтаж" },
            { label: "Бесплатный выезд" },
            { label: "IP по цене аналога" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200 backdrop-blur-sm"
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-400/15 text-brand-300">
                <ShieldIcon className="h-4 w-4" />
              </span>
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* мягкое свечение снизу */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night-950 to-transparent"
        aria-hidden
      />
    </section>
  );
}
