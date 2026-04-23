"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/home/Icons";
import { PhoneMaskInput } from "@/components/home/PhoneMaskInput";

export function CatalogLeadForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("_action", "catalog");
    fd.set("system_info", "Запрос каталога — нижняя форма");
    setStatus("sending");
    try {
      const res = await fetch("/api/zakaz", {
        method: "POST",
        body: fd,
        headers: { "X-Requested-With": "XMLHttpRequest" },
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="section-pad relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_30%_50%,_rgba(6,182,212,0.12),_transparent_70%),radial-gradient(ellipse_50%_50%_at_80%_50%,_rgba(99,102,241,0.08),_transparent_70%)]"
      />
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-night-800/80 via-night-900/80 to-night-950/80 p-8 backdrop-blur-xl sm:p-12 lg:p-14">
          <div
            aria-hidden
            className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
                Каталог с ценами
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Получите полный каталог{" "}
                <span className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-transparent">
                  прямо на e-mail
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Всё оборудование со скидками, характеристиками и вариантами
                комплектации. Обычно отправляем в течение 10 минут в рабочее
                время.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                {[
                  "100+ позиций оборудования",
                  "Специальные цены текущего месяца",
                  "Готовые комплекты под задачу",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-brand-400/15 text-brand-300">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {status === "sent" ? (
              <div className="rounded-2xl border border-brand-400/30 bg-brand-400/5 p-8 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-400/15 text-brand-300">
                  <CheckIcon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">
                  Каталог уже в пути
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Проверьте почту через пару минут.
                </p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="space-y-3 rounded-2xl border border-white/10 bg-night-950/60 p-6 backdrop-blur-sm"
              >
                <input type="hidden" name="_element" value="data" />
                <PhoneMaskInput required />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Ваш e-mail"
                  className="w-full rounded-xl border border-white/10 bg-night-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-brand-400 focus:bg-night-950 focus:ring-2 focus:ring-brand-400/30"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-brand-500 to-brand-300 py-3.5 text-sm font-bold text-night-950 shadow-[0_10px_30px_-10px_rgba(34,211,238,0.6)] transition hover:shadow-[0_18px_40px_-12px_rgba(34,211,238,0.8)] disabled:opacity-60"
                >
                  {status === "sending" ? "Отправляем…" : "Получить каталог"}
                </button>
                {status === "error" && (
                  <p className="text-center text-xs text-red-400">
                    Ошибка отправки — попробуйте ещё раз
                  </p>
                )}
                <p className="text-center text-[11px] leading-relaxed text-slate-500">
                  Данные конфиденциальны и не передаются третьим лицам
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
