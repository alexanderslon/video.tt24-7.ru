"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { value: 1127, label: "установленных камер", suffix: "+" },
  { value: 155, label: "реализованных проектов", suffix: "+" },
  { value: 126, label: "довольных клиентов", suffix: "" },
  { value: 5, label: "сотрудников в штате", suffix: "" },
  { value: 7, label: "лет опыта работы", suffix: "" },
];

function useCountUp(target: number, play: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!play) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, play, duration]);
  return value;
}

function StatItem({
  value,
  label,
  suffix,
  play,
}: {
  value: number;
  label: string;
  suffix: string;
  play: boolean;
}) {
  const n = useCountUp(value, play);
  return (
    <div className="group relative flex flex-col items-start rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-sm transition hover:border-brand-400/30">
      <span className="text-4xl font-black tracking-tight text-white sm:text-5xl">
        {n.toLocaleString("ru-RU")}
        <span className="text-brand-400">{suffix}</span>
      </span>
      <span className="mt-1 text-[12.5px] leading-tight text-slate-400">
        {label}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-5 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent opacity-0 transition group-hover:opacity-100"
      />
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setPlay(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative -mt-8 sm:-mt-12">
      <div className="container-page">
        <div
          ref={ref}
          className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {STATS.map((s) => (
            <StatItem
              key={s.label}
              value={s.value}
              label={s.label}
              suffix={s.suffix}
              play={play}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
