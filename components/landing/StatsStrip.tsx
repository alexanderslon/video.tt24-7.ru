import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { STATS } from "@/lib/content";

export function StatsStrip() {
  return (
    <section
      id="about"
      className="relative bg-gradient-to-br from-brand-800 via-brand-700 to-brand-500 text-white"
    >
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35), transparent 40%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.15), transparent 50%)",
        }}
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((s) => (
            <li
              key={s.label}
              className="relative rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 glass-border"
            >
              <div className="text-4xl sm:text-5xl font-bold tracking-tight text-white drop-shadow">
                <AnimatedCounter value={s.value} />
                <span className="text-brand-200 ml-0.5">+</span>
              </div>
              <div className="mt-2 text-sm sm:text-[15px] text-white/80 leading-snug">
                {s.label}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
