import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { WHY_US } from "@/lib/content";

export function WhyUs() {
  return (
    <section className="relative bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Гарантии"
          title="Почему нам доверяют"
          subtitle="За 12 лет работы мы разобрались, что действительно важно клиенту — и сделали это стандартом."
        />
        <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_US.map((w, i) => (
            <Reveal
              key={w.title}
              as="li"
              delay={i * 50}
              className="relative rounded-3xl bg-white border border-line/70 p-6 hover:border-brand-200 hover:shadow-[var(--shadow-soft)] transition-all"
            >
              <div className="text-brand-500 text-sm font-bold tabular-nums">
                0{i + 1}
              </div>
              <h3 className="mt-3 text-[17px] font-semibold text-ink tracking-tight leading-snug">
                {w.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {w.text}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
