import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ADVANTAGES } from "@/lib/content";

const ICONS = [
  // hammer
  (
    <path
      key="p"
      d="M14 3l7 7-3 3-3-3-7 7-4-4 7-7-3-3 3-3z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // eye-off
  (
    <>
      <path
        key="p"
        d="M2 12s3.5-7 10-7c2.3 0 4.3.8 5.9 2M22 12s-3.5 7-10 7c-2.3 0-4.3-.8-5.9-2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        key="l"
        d="M3 3l18 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </>
  ),
  // wifi
  (
    <>
      <path
        key="a"
        d="M3 9c5-4 13-4 18 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        key="b"
        d="M6 13c3.5-3 8.5-3 12 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        key="c"
        d="M9 17c2-1.5 4-1.5 6 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle key="d" cx="12" cy="20" r="1.2" fill="currentColor" />
    </>
  ),
  // sparkle
  (
    <>
      <path
        key="p1"
        d="M12 4v4M12 16v4M4 12h4M16 12h4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        key="p2"
        d="M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </>
  ),
  // phone
  (
    <path
      key="p"
      d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  // gift
  (
    <>
      <rect
        key="a"
        x="3"
        y="9"
        width="18"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        key="b"
        d="M3 13h18M12 9v12"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        key="c"
        d="M8 9a3 3 0 0 1 0-6c2 0 4 3 4 6M16 9a3 3 0 0 0 0-6c-2 0-4 3-4 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </>
  ),
];

export function Advantages() {
  return (
    <section className="relative bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Наши преимущества"
          title="Почему нас выбирают"
          subtitle="Системы, которые хочется не прятать — настолько они аккуратно смонтированы."
        />

        <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADVANTAGES.map((a, i) => (
            <Reveal
              key={a.title}
              as="li"
              delay={i * 80}
              className="group relative rounded-3xl bg-surface border border-line/70 p-7 hover:border-brand-200 hover:bg-white hover:shadow-[var(--shadow-soft)] transition-all duration-300"
            >
              <div className="h-12 w-12 rounded-2xl bg-brand-50 text-brand-600 grid place-items-center group-hover:bg-brand-600 group-hover:text-white transition-colors">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  {ICONS[i]}
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-ink tracking-tight">
                {a.title}
              </h3>
              <p className="mt-2 text-[15px] text-muted leading-relaxed">
                {a.text}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
