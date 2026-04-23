import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CallButton } from "@/components/ui/CallButton";
import { PRODUCTS } from "@/lib/content";

export function Catalog() {
  return (
    <section className="relative bg-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Оборудование"
            title="Популярное в каталоге"
            subtitle="Более 100 позиций на складе. Подскажем, что подойдёт именно вам."
          />
          <div className="md:pb-2">
            <CallButton
              variant="outline"
              size="md"
              systemInfo="Запрос каталога"
              modalTitle="Получите каталог"
              modalSubtitle="Пришлём полный прайс-лист на почту."
            >
              Получить полный каталог
            </CallButton>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {PRODUCTS.map((p, i) => (
            <Reveal
              key={p.title + i}
              as="li"
              delay={i * 60}
              className="group relative rounded-3xl bg-white border border-line/70 overflow-hidden hover:-translate-y-1 hover:shadow-[var(--shadow-soft)] hover:border-brand-200 transition-all duration-300"
            >
              <div className="aspect-square bg-surface-2 relative overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
                  className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 text-[11px] font-semibold uppercase tracking-wider">
                  Скидка
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-[15px] font-semibold text-ink leading-snug min-h-[44px]">
                  {p.title}
                </h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-lg font-bold text-ink">
                    {p.newPrice}
                  </span>
                  <span className="text-xs text-muted-2 line-through">
                    {p.oldPrice}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm text-muted-2">
          …и ещё более 100 товаров в наличии на складе
        </p>
      </div>
    </section>
  );
}
