"use client";

import { useState } from "react";
import {
  PhoneIcon,
  MailIcon,
  PinIcon,
  ClockIcon,
  CheckIcon,
} from "@/components/home/Icons";
import { PhoneMaskInput } from "@/components/home/PhoneMaskInput";

export function Contacts() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("_action", "callback-final");
    fd.set("system_info", "Нужна консультация — итоговая форма");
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
    <section className="section-pad relative">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-night-800/80 via-night-900/80 to-night-950/80 p-8 backdrop-blur-xl sm:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl"
            />
            <div className="relative">
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
                Контакты
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Будем рады видеть{" "}
                <span className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-transparent">
                  в офисе
                </span>
              </h2>

              <ul className="mt-8 space-y-5">
                <ContactLine
                  icon={<PhoneIcon className="h-5 w-5" />}
                  label="Телефон"
                >
                  <a
                    href="tel:+73843209707"
                    className="block text-lg font-bold text-white transition hover:text-brand-300"
                  >
                    +7 (3843) 209-707
                  </a>
                  <a
                    href="tel:+79627341707"
                    className="block text-sm text-slate-400 transition hover:text-brand-300"
                  >
                    +7-962-734-17-07
                  </a>
                </ContactLine>

                <ContactLine
                  icon={<MailIcon className="h-5 w-5" />}
                  label="E-mail"
                >
                  <a
                    href="mailto:video24-7@inbox.ru"
                    className="text-base font-semibold text-white transition hover:text-brand-300"
                  >
                    video24-7@inbox.ru
                  </a>
                </ContactLine>

                <ContactLine
                  icon={<PinIcon className="h-5 w-5" />}
                  label="Адрес"
                >
                  <span className="text-base text-white">
                    г. Новокузнецк, ул. Орджоникидзе, д. 18, офис 440
                  </span>
                </ContactLine>

                <ContactLine
                  icon={<ClockIcon className="h-5 w-5" />}
                  label="Часы работы"
                >
                  <span className="text-base text-white">
                    Без выходных, с 10:00 до 19:00
                  </span>
                </ContactLine>
              </ul>

              {status === "sent" ? (
                <div className="mt-8 flex items-center gap-3 rounded-xl border border-brand-400/30 bg-brand-400/10 px-4 py-3">
                  <CheckIcon className="h-5 w-5 text-brand-300" />
                  <span className="text-sm text-white">
                    Заявка принята — свяжемся в течение 15 минут
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={submit}
                  className="mt-8 rounded-2xl border border-white/10 bg-night-950/60 p-5"
                >
                  <input type="hidden" name="_element" value="data" />
                  <div className="text-[14px] font-semibold text-white">
                    Нужна консультация?
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-slate-400">
                    Оставьте заявку — перезвоним в течение 15 минут.
                  </div>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      placeholder="Ваше имя"
                      className="w-full rounded-xl border border-white/10 bg-night-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-brand-400 focus:bg-night-950 focus:ring-2 focus:ring-brand-400/30"
                    />
                    <PhoneMaskInput required />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-brand-500 to-brand-300 px-5 py-3 text-sm font-bold text-night-950 shadow-[0_12px_30px_-12px_rgba(34,211,238,0.6)] transition hover:shadow-[0_18px_40px_-12px_rgba(34,211,238,0.8)] disabled:opacity-60"
                  >
                    {status === "sending" ? "Отправляем…" : "Жду звонка"}
                  </button>
                  {status === "error" && (
                    <p className="mt-2 text-center text-xs text-red-400">
                      Ошибка отправки — попробуйте ещё раз
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-night-900 min-h-[500px]">
            <iframe
              title="Карта"
              src="https://yandex.ru/map-widget/v1/?um=constructor%3Afc544fca0df6aeb1fbfcd7638b398682be7dd40b5d37b70a22f37db094889dc4&source=constructor"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactLine({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-400/10 text-brand-300 ring-1 ring-brand-400/20">
        {icon}
      </span>
      <div>
        <div className="text-[11.5px] font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </div>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
