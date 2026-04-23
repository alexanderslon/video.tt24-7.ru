const items = [
  {
    title: "Лучшие цены",
    text: "Оптимальное соотношение цена-качество. Гарантируем работу и держим приемлемые цены.",
  },
  {
    title: "Оптимальное решение",
    text: "Не навязываем дорогое или неподходящее. Под каждую задачу — свой лучший вариант.",
  },
  {
    title: "Сочетание с интерьером",
    text: "Монтаж, идеально вписывающийся в интерьер объекта любого типа.",
  },
  {
    title: "Гарантия — 1 год",
    text: "Гарантия 12 месяцев, постгарантийное обслуживание и широкий спектр услуг.",
  },
  {
    title: "Круглосуточно",
    text: "Работаем по ночам и в выходные. Всегда есть свободные бригады.",
  },
  {
    title: "Проверенное оборудование",
    text: "Качественные бренды, тестируем новинки. Эксклюзивные дилеры нескольких производителей.",
  },
  {
    title: "Соблюдаем сроки",
    text: "Монтаж объектов до 10 камер — в течение 24 часов. Всегда точно в срок.",
  },
  {
    title: "Есть на складе",
    text: "Большинство позиций в наличии. Под заказ поставляем за 1–2 дня.",
  },
];

export function WhyUs() {
  return (
    <section className="section-pad relative">
      <div className="container-page">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
            Почему нам доверяют
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            8 причин выбрать{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-transparent">
              VIDEO24-7
            </span>
          </h2>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition hover:border-brand-400/30"
            >
              <div className="text-5xl font-black leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(34,211,238,0.35)]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 text-[16px] font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
