"use client";

import Image from "next/image";
import { useState } from "react";
import { clsx } from "@/lib/clsx";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CallButton } from "@/components/ui/CallButton";
import { SOLUTIONS } from "@/lib/content";

export function SolutionsTabs() {
  const [active, setActive] = useState(SOLUTIONS[0].id);
  const current = SOLUTIONS.find((s) => s.id === active) ?? SOLUTIONS[0];

  return (
    <section className="relative bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Готовые решения"
          title="Комплекты под любой объект"
          subtitle="Выберите тип объекта — покажем два варианта: бюджетный аналог и цифровую IP-систему."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {SOLUTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(s.id)}
              className={clsx(
                "px-5 py-2.5 rounded-full text-sm font-semibold transition",
                active === s.id
                  ? "bg-ink text-white shadow-[0_8px_20px_-8px_rgba(15,23,42,0.4)]"
                  : "bg-surface text-ink-soft hover:bg-surface-2 border border-line/70"
              )}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.1fr_1fr_1fr] gap-5">
          <div className="relative rounded-3xl overflow-hidden min-h-[340px] lg:min-h-0">
            <Image
              src={current.image}
              alt={current.label}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-ink/80 via-ink/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="text-xs uppercase tracking-[0.18em] text-brand-200 font-semibold">
                Объект
              </div>
              <div className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight">
                {current.label}
              </div>
            </div>
          </div>

          {current.systems.map((sys, idx) => (
            <div
              key={idx}
              className={clsx(
                "relative rounded-3xl p-7 border flex flex-col",
                idx === 1
                  ? "bg-ink text-white border-ink"
                  : "bg-surface border-line/70"
              )}
            >
              {idx === 1 && (
                <span className="absolute -top-3 right-6 inline-flex items-center px-3 py-1 rounded-full bg-brand-500 text-white text-[11px] font-bold uppercase tracking-wider shadow-[0_8px_20px_-8px_rgba(6,182,212,0.6)]">
                  Рекомендуем
                </span>
              )}
              <h3
                className={clsx(
                  "text-xl font-bold tracking-tight",
                  idx === 1 ? "text-white" : "text-ink"
                )}
              >
                {sys.kind}
              </h3>
              <ul
                className={clsx(
                  "mt-5 space-y-2.5 text-[15px] flex-1",
                  idx === 1 ? "text-white/80" : "text-muted"
                )}
              >
                {sys.features.map((f) => (
                  <li key={f} className="flex gap-2.5 leading-snug">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className={clsx(
                        "mt-0.5 h-5 w-5 shrink-0",
                        idx === 1 ? "text-brand-300" : "text-brand-500"
                      )}
                      aria-hidden
                    >
                      <path
                        d="M5 12.5l4.5 4.5L19 7"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-6 border-t border-dashed border-muted-2/30">
                <div className="flex items-baseline gap-3">
                  <span
                    className={clsx(
                      "text-sm line-through",
                      idx === 1 ? "text-white/40" : "text-muted-2"
                    )}
                  >
                    {sys.priceOld}
                  </span>
                  <span
                    className={clsx(
                      "text-2xl font-bold tracking-tight",
                      idx === 1 ? "text-brand-200" : "text-ink"
                    )}
                  >
                    {sys.priceNew}
                  </span>
                </div>
                <div className="mt-4">
                  <CallButton
                    variant={idx === 1 ? "primary" : "soft"}
                    size="md"
                    className="w-full"
                    systemInfo={`${sys.kind} для объекта «${current.label}»`}
                    modalTitle="Подробнее о комплекте"
                    modalSubtitle="Расскажем детали и подстроим под вашу задачу."
                  >
                    Подробнее
                  </CallButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
