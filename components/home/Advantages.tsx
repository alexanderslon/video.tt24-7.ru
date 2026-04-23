import {
  PaintIcon,
  InvisibleIcon,
  WifiIcon,
  SparkleIcon,
  EyeIcon,
  BoltIcon,
} from "@/components/home/Icons";

const items = [
  {
    icon: PaintIcon,
    title: "Монтаж без повреждений",
    text: "Аккуратный монтаж, который идеально встроится в интерьер любого объекта.",
  },
  {
    icon: InvisibleIcon,
    title: "Скрытая установка",
    text: "Камеры можно установить незаметно — никто не догадается, что ведётся съёмка.",
  },
  {
    icon: WifiIcon,
    title: "Wi-Fi передача данных",
    text: "Минимум проводов и штроб. Современное оборудование работает без кабелей.",
  },
  {
    icon: SparkleIcon,
    title: "Простое использование",
    text: "Система понятна даже без технической подготовки — разберётся каждый.",
  },
  {
    icon: EyeIcon,
    title: "Просмотр со смартфона",
    text: "Подключайтесь к камерам откуда угодно: через телефон, планшет или ноутбук.",
  },
  {
    icon: BoltIcon,
    title: "Бесплатная настройка",
    text: "Все сопутствующие работы и настройка программы — в стоимости монтажа.",
  },
];

export function Advantages() {
  return (
    <section className="section-pad relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,_rgba(34,211,238,0.08),_transparent_60%)]"
      />
      <div className="container-page">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
            Преимущества
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Почему стоит{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-transparent">
              работать с нами
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Мы делаем системы, которые работают годами без вашего участия.
            Решаем всё — от проекта до запуска и обслуживания.
          </p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-6 transition hover:border-brand-400/30"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-400/10 blur-2xl opacity-0 transition group-hover:opacity-100"
              />
              <div className="relative grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-400/20 to-brand-600/20 text-brand-300 ring-1 ring-brand-400/20">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-[17px] font-semibold tracking-tight text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
