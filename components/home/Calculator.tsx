"use client";

import { useState } from "react";
import { CheckIcon, ArrowRightIcon } from "@/components/home/Icons";
import { PhoneMaskInput } from "@/components/home/PhoneMaskInput";

type Cams = {
  hid_cam: number;
  out_cam: number;
  inn_cam: number;
  rot_cam: number;
};

const CAM_LABELS: { key: keyof Cams; label: string; hint: string }[] = [
  { key: "hid_cam", label: "Скрытые", hint: "скрытый монтаж" },
  { key: "out_cam", label: "Уличные", hint: "для улицы и периметра" },
  { key: "inn_cam", label: "Внутренние", hint: "в помещениях" },
  { key: "rot_cam", label: "Поворотные", hint: "PTZ-камеры" },
];

const SYS_TYPES = [
  { value: "Цифровая", label: "Цифровая", hint: "IP, HD, удалённый доступ" },
  { value: "Аналоговая", label: "Аналоговая", hint: "бюджетное решение" },
];

const VID_TYPES = [
  {
    value: "Эконом",
    label: "Эконом",
    hint: "обзорная система наблюдения",
  },
  {
    value: "Стандарт",
    label: "Стандарт",
    hint: "обзорные + фокусированные камеры",
  },
  {
    value: "Профи",
    label: "Профи",
    hint: "HD, высокое разрешение, цветопередача",
  },
];

const ARCHIVES = ["до 30 дней", "до 60 дней", "более 60 дней"];
const MONTAG_TYPES = ["Специалисты", "Самостоятельно"];

export function Calculator() {
  const [step, setStep] = useState<1 | 2>(1);
  const [cams, setCams] = useState<Cams>({
    hid_cam: 1,
    out_cam: 1,
    inn_cam: 1,
    rot_cam: 1,
  });
  const [sysType, setSysType] = useState(SYS_TYPES[0].value);
  const [vidType, setVidType] = useState(VID_TYPES[1].value);
  const [archive, setArchive] = useState(ARCHIVES[0]);
  const [montag, setMontag] = useState(MONTAG_TYPES[0]);

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = cams.hid_cam + cams.out_cam + cams.inn_cam + cams.rot_cam;

  function setCam(key: keyof Cams, delta: number) {
    setCams((c) => ({ ...c, [key]: Math.max(0, c[key] + delta) }));
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("_action", "calc");
    fd.set("_element", "data");
    fd.set("hid_cam", String(cams.hid_cam));
    fd.set("out_cam", String(cams.out_cam));
    fd.set("inn_cam", String(cams.inn_cam));
    fd.set("rot_cam", String(cams.rot_cam));
    fd.set("sys_type", sysType);
    fd.set("vid_type", vidType);
    fd.set("rec_archive", archive);
    fd.set("sys_montag", montag);

    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/calk", {
        method: "POST",
        body: fd,
        headers: { "X-Requested-With": "XMLHttpRequest" },
      });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      setError("Не получилось отправить. Попробуйте ещё раз.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="calculator"
      className="section-pad relative overflow-hidden scroll-mt-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,_rgba(34,211,238,0.08),_transparent_60%)]"
      />
      <div className="container-page">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
            Калькулятор
          </div>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Быстрый расчёт{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-transparent">
              стоимости
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
            Ответьте на 5 вопросов — пришлём индивидуальный расчёт за 15 минут.
          </p>
        </div>

        <div className="relative mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-night-800/60 to-night-950/60 p-6 backdrop-blur-xl sm:p-10">
          {sent ? (
            <div className="py-10 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-400/15 text-brand-300">
                <CheckIcon className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-2xl font-bold text-white">
                Заявка на расчёт принята
              </h3>
              <p className="mt-3 text-sm text-slate-400">
                Наш специалист подготовит расчёт и свяжется с вами в ближайшее
                время.
              </p>
            </div>
          ) : (
            <form onSubmit={submit}>
              {/* прогресс */}
              <div className="flex items-center gap-3 text-[11.5px] font-semibold uppercase tracking-wider">
                <span
                  className={
                    step === 1 ? "text-brand-300" : "text-slate-500"
                  }
                >
                  Шаг 1 · Параметры
                </span>
                <span className="h-px flex-1 bg-white/10" />
                <span
                  className={
                    step === 2 ? "text-brand-300" : "text-slate-500"
                  }
                >
                  Шаг 2 · Контакты
                </span>
              </div>

              {step === 1 && (
                <div className="mt-8 space-y-10">
                  <fieldset>
                    <legend className="text-[15px] font-semibold text-white">
                      1. Сколько камер нужно?
                    </legend>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {CAM_LABELS.map(({ key, label, hint }) => (
                        <div
                          key={key}
                          className="flex items-center justify-between rounded-xl border border-white/10 bg-night-950/60 p-4"
                        >
                          <div>
                            <div className="text-[14px] font-semibold text-white">
                              {label}
                            </div>
                            <div className="text-[12px] text-slate-500">
                              {hint}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-label="минус"
                              onClick={() => setCam(key, -1)}
                              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-xl text-white transition hover:bg-white/10"
                            >
                              −
                            </button>
                            <input
                              type="text"
                              readOnly
                              value={cams[key]}
                              className="w-10 bg-transparent text-center text-lg font-bold text-white outline-none"
                            />
                            <button
                              type="button"
                              aria-label="плюс"
                              onClick={() => setCam(key, +1)}
                              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-xl text-white transition hover:bg-white/10"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 text-right text-[13px] text-slate-400">
                      Всего камер:{" "}
                      <span className="text-lg font-bold text-brand-300">
                        {total}
                      </span>
                    </div>
                  </fieldset>

                  <RadioGroup
                    legend="2. Какую систему хотите?"
                    options={SYS_TYPES}
                    value={sysType}
                    onChange={setSysType}
                  />

                  <RadioGroup
                    legend="3. Тип видео"
                    options={VID_TYPES}
                    value={vidType}
                    onChange={setVidType}
                    cols={3}
                  />

                  <RadioGroup
                    legend="4. Архив записи"
                    options={ARCHIVES.map((v) => ({ value: v, label: v }))}
                    value={archive}
                    onChange={setArchive}
                    cols={3}
                  />

                  <RadioGroup
                    legend="5. Как планируете монтаж?"
                    options={[
                      {
                        value: "Специалисты",
                        label: "Установка специалистами",
                        hint: "под ключ, с гарантией",
                      },
                      {
                        value: "Самостоятельно",
                        label: "Своими силами",
                        hint: "только оборудование",
                      },
                    ]}
                    value={montag}
                    onChange={setMontag}
                  />

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-300 px-7 py-3.5 text-sm font-bold text-night-950 shadow-[0_12px_30px_-12px_rgba(34,211,238,0.6)] transition hover:shadow-[0_18px_40px_-12px_rgba(34,211,238,0.8)]"
                    >
                      Далее
                      <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="mt-8 space-y-5">
                  <div className="rounded-2xl border border-white/10 bg-night-950/60 p-5 text-[13px] text-slate-400">
                    Итог: <b className="text-white">{total} камер</b>,{" "}
                    <b className="text-white">{sysType}</b>,{" "}
                    <b className="text-white">{vidType}</b>, архив{" "}
                    <b className="text-white">{archive}</b>, монтаж{" "}
                    <b className="text-white">{montag}</b>
                  </div>

                  <h3 className="text-[17px] font-semibold text-white">
                    Ваши контактные данные
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      name="name"
                      placeholder="Ваше имя"
                      required
                      className="w-full rounded-xl border border-white/10 bg-night-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-brand-400 focus:bg-night-950 focus:ring-2 focus:ring-brand-400/30"
                    />
                    <PhoneMaskInput required />
                  </div>

                  {error && (
                    <p className="text-center text-sm text-red-400">{error}</p>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                    >
                      ← Назад
                    </button>
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-300 px-7 py-3.5 text-sm font-bold text-night-950 shadow-[0_12px_30px_-12px_rgba(34,211,238,0.6)] transition hover:shadow-[0_18px_40px_-12px_rgba(34,211,238,0.8)] disabled:opacity-60"
                    >
                      {sending ? "Отправляем…" : "Получить расчёт"}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function RadioGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
  cols = 2,
}: {
  legend: string;
  options: { value: T; label: string; hint?: string }[];
  value: T;
  onChange: (v: T) => void;
  cols?: 2 | 3;
}) {
  return (
    <fieldset>
      <legend className="text-[15px] font-semibold text-white">{legend}</legend>
      <div
        className={`mt-4 grid gap-3 ${
          cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
        }`}
      >
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              type="button"
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={`group flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                active
                  ? "border-brand-400/40 bg-brand-400/10 shadow-[0_10px_30px_-12px_rgba(34,211,238,0.5)]"
                  : "border-white/10 bg-night-950/60 hover:border-white/20"
              }`}
            >
              <span
                className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition ${
                  active
                    ? "border-brand-400 bg-brand-400"
                    : "border-white/20 bg-transparent"
                }`}
              >
                {active && (
                  <span className="h-2 w-2 rounded-full bg-night-950" />
                )}
              </span>
              <span>
                <span
                  className={`block text-[13.5px] font-semibold ${
                    active ? "text-white" : "text-slate-200"
                  }`}
                >
                  {opt.label}
                </span>
                {opt.hint && (
                  <span className="mt-0.5 block text-[12px] text-slate-500">
                    {opt.hint}
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
