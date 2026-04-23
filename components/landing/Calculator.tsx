"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { clsx } from "@/lib/clsx";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Counts = {
  hid_cam: number;
  out_cam: number;
  inn_cam: number;
  rot_cam: number;
};

const CAM_OPTS: { key: keyof Counts; label: string; hint: string }[] = [
  { key: "hid_cam", label: "Скрытые", hint: "незаметные" },
  { key: "out_cam", label: "Уличные", hint: "всепогодные" },
  { key: "inn_cam", label: "Внутренние", hint: "для помещений" },
  { key: "rot_cam", label: "Поворотные", hint: "PTZ с обзором 360°" },
];

const SYS_TYPES = ["Цифровая", "Аналоговая"];
const VID_TYPES = [
  { value: "Эконом", desc: "Обзорная система слежения" },
  { value: "Стандарт", desc: "Несколько обзорных камер + узконаправленные" },
  { value: "Профи", desc: "HD с высоким разрешением и цветопередачей" },
];
const ARCHIVES = ["до 30 дней", "до 60 дней", "более 60 дней"];
const MONTAGS = ["Специалисты", "Самостоятельно"];

export function Calculator() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [counts, setCounts] = useState<Counts>({
    hid_cam: 0,
    out_cam: 2,
    inn_cam: 2,
    rot_cam: 0,
  });
  const [sysType, setSysType] = useState("Цифровая");
  const [vidType, setVidType] = useState("Стандарт");
  const [archive, setArchive] = useState("до 30 дней");
  const [montag, setMontag] = useState("Специалисты");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total =
    counts.hid_cam + counts.out_cam + counts.inn_cam + counts.rot_cam;

  function inc(key: keyof Counts, delta: number) {
    setCounts((c) => ({
      ...c,
      [key]: Math.max(0, Math.min(99, c[key] + delta)),
    }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSending(true);
    const data = new FormData(e.currentTarget);
    data.set("hid_cam", String(counts.hid_cam));
    data.set("out_cam", String(counts.out_cam));
    data.set("inn_cam", String(counts.inn_cam));
    data.set("rot_cam", String(counts.rot_cam));
    data.set("sys_type", sysType);
    data.set("vid_type", vidType);
    data.set("rec_archive", archive);
    data.set("sys_montag", montag);

    try {
      const res = await fetch("/api/calk", {
        method: "POST",
        body: data,
        headers: { "x-requested-with": "XMLHttpRequest" },
      });
      if (!res.ok) throw new Error(String(res.status));
      router.push("/success");
    } catch (err) {
      console.error(err);
      setError(
        "Не удалось отправить. Позвоните нам напрямую: +7 (3843) 209-707"
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="calc"
      className="relative overflow-hidden bg-ink text-white"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 10% 0%, rgba(6,182,212,0.25), transparent 50%), radial-gradient(ellipse 60% 50% at 100% 100%, rgba(8,145,178,0.25), transparent 60%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <SectionHeading
          tone="dark"
          eyebrow="Калькулятор"
          title="Быстрый расчёт стоимости"
          subtitle="Ответьте на 5 вопросов — подготовим индивидуальное предложение."
        />

        <form
          onSubmit={onSubmit}
          className="mt-14 mx-auto max-w-4xl rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-10 glass-border"
        >
          {step === 1 && (
            <div className="space-y-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-7 w-7 grid place-items-center rounded-full bg-brand-500 text-white text-xs font-bold">
                    1
                  </span>
                  <h4 className="text-lg font-semibold">
                    Сколько камер планируете установить?
                  </h4>
                </div>
                <div className="mt-5 grid sm:grid-cols-2 gap-3">
                  {CAM_OPTS.map((o) => (
                    <div
                      key={o.key}
                      className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 border border-white/10 px-4 py-3"
                    >
                      <div>
                        <div className="font-semibold">{o.label}</div>
                        <div className="text-xs text-white/50">{o.hint}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => inc(o.key, -1)}
                          className="h-9 w-9 rounded-full bg-white/10 border border-white/15 grid place-items-center hover:bg-white/20 transition"
                          aria-label={`Убрать ${o.label.toLowerCase()}`}
                        >
                          −
                        </button>
                        <div className="w-8 text-center font-semibold tabular-nums">
                          {counts[o.key]}
                        </div>
                        <button
                          type="button"
                          onClick={() => inc(o.key, +1)}
                          className="h-9 w-9 rounded-full bg-brand-500 text-white grid place-items-center hover:bg-brand-400 transition"
                          aria-label={`Добавить ${o.label.toLowerCase()}`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 text-sm text-white/60">
                  Итого камер: <span className="font-semibold text-white">{total}</span>
                </div>
              </div>

              <FieldGroup
                step={2}
                title="Какую систему хотите использовать?"
                options={SYS_TYPES}
                value={sysType}
                onChange={setSysType}
              />

              <div>
                <div className="flex items-center gap-3">
                  <span className="h-7 w-7 grid place-items-center rounded-full bg-brand-500 text-white text-xs font-bold">
                    3
                  </span>
                  <h4 className="text-lg font-semibold">Тип видео</h4>
                </div>
                <div className="mt-5 grid gap-2">
                  {VID_TYPES.map((v) => (
                    <label
                      key={v.value}
                      className={clsx(
                        "flex items-start gap-3 rounded-2xl px-4 py-3 cursor-pointer transition border",
                        vidType === v.value
                          ? "bg-brand-500/15 border-brand-300/50"
                          : "bg-white/5 border-white/10 hover:bg-white/10"
                      )}
                    >
                      <input
                        type="radio"
                        name="vid_type_radio"
                        checked={vidType === v.value}
                        onChange={() => setVidType(v.value)}
                        className="mt-1 accent-brand-400"
                      />
                      <div>
                        <div className="font-semibold">{v.value}</div>
                        <div className="text-xs text-white/60">{v.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <FieldGroup
                step={4}
                title="Архив записи"
                options={ARCHIVES}
                value={archive}
                onChange={setArchive}
              />

              <FieldGroup
                step={5}
                title="Как планируете монтаж?"
                options={MONTAGS}
                value={montag}
                onChange={setMontag}
              />

              <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                <p className="text-sm text-white/60">
                  Следующий шаг — контактные данные.
                </p>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="h-12 px-7 rounded-full bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 font-semibold shadow-[0_10px_28px_-10px_rgba(8,145,178,0.6)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(8,145,178,0.65)] transition-all"
                >
                  Рассчитать →
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className="text-xl font-bold">
                Введите контактные данные
              </h3>
              <p className="mt-2 text-sm text-white/60">
                Наши специалисты рассчитают стоимость и свяжутся с вами.
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Ваше имя"
                  required
                  className="h-12 rounded-xl bg-white/10 border border-white/15 px-4 text-white placeholder:text-white/50 focus:border-brand-300 focus:bg-white/15 outline-none transition"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="+7 (___) ___-__-__"
                  required
                  className="h-12 rounded-xl bg-white/10 border border-white/15 px-4 text-white placeholder:text-white/50 focus:border-brand-300 focus:bg-white/15 outline-none transition"
                />
              </div>
              {error && (
                <p className="mt-4 text-sm text-red-400">{error}</p>
              )}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm text-white/70 hover:text-white transition"
                >
                  ← Назад
                </button>
                <button
                  type="submit"
                  disabled={sending}
                  className="h-12 px-7 rounded-full bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 font-semibold shadow-[0_10px_28px_-10px_rgba(8,145,178,0.6)] hover:-translate-y-0.5 transition-all disabled:opacity-60"
                >
                  {sending ? "Отправляем…" : "Отправить заявку"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function FieldGroup({
  step,
  title,
  options,
  value,
  onChange,
}: {
  step: number;
  title: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="h-7 w-7 grid place-items-center rounded-full bg-brand-500 text-white text-xs font-bold">
          {step}
        </span>
        <h4 className="text-lg font-semibold">{title}</h4>
      </div>
      <div className="mt-5 grid sm:grid-cols-2 gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={clsx(
              "px-5 py-3 rounded-2xl text-left transition border",
              value === opt
                ? "bg-brand-500/20 border-brand-300/60 text-white"
                : "bg-white/5 border-white/10 text-white/80 hover:bg-white/10"
            )}
          >
            <span className="font-semibold">{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
