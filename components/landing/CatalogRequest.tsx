import { LeadForm } from "@/components/ui/LeadForm";

export function CatalogRequest() {
  return (
    <section className="relative bg-surface">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-ink to-brand-900 text-white p-8 sm:p-14 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.4)]">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, rgba(34,211,238,0.35), transparent 40%), radial-gradient(circle at 20% 100%, rgba(8,145,178,0.35), transparent 45%)",
            }}
            aria-hidden
          />
          <div className="relative grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-brand-200">
                Прайс-лист
              </div>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                Получите полный каталог с&nbsp;ценами
              </h2>
              <p className="mt-4 text-white/70 text-base sm:text-lg leading-relaxed max-w-lg">
                Введите почту — отправим PDF с ассортиментом, описаниями и
                актуальными ценами.
              </p>
            </div>
            <div>
              <LeadForm
                fields={["phone", "email"]}
                tone="dark"
                layout="stacked"
                action="catalog"
                systemInfo="Запрос каталога с прайсом"
                submitLabel="Получить каталог"
                note="Вся предоставляемая информация конфиденциальна."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
