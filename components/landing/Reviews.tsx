import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REVIEW_IMAGES } from "@/lib/content";

export function Reviews() {
  return (
    <section className="relative bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <SectionHeading
          eyebrow="Отзывы"
          title="Благодарственные письма"
          subtitle="Документальное подтверждение качества нашей работы."
        />
        <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEW_IMAGES.map((r, i) => (
            <li
              key={r.full}
              className="group relative aspect-[288/409] rounded-3xl overflow-hidden border border-line/70 bg-surface hover:shadow-[var(--shadow-soft)] transition-all"
            >
              <a
                href={r.full}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 block"
              >
                <Image
                  src={r.thumb}
                  alt={`Отзыв №${i + 1}`}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white text-sm font-semibold flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M15 3h6v6M21 3l-8 8M10 21H4v-6M4 21l8-8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  Открыть
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
