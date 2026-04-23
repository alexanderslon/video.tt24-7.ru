import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CLIENT_LOGOS } from "@/lib/content";

export function Clients() {
  const loop = [...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return (
    <section className="relative bg-surface overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Клиенты"
          title="Нам доверяют"
          subtitle="От небольших офисов до крупных объектов — мы работали с компаниями разного масштаба."
        />
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />
        <div
          className="flex gap-10 py-8 hover:[animation-play-state:paused]"
          style={{ animation: "marquee 50s linear infinite", width: "max-content" }}
        >
          {loop.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="shrink-0 h-16 w-36 relative grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="144px"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
