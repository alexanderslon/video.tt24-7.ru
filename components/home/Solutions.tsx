"use client";

import { useState } from "react";
import Image from "next/image";
import {
  HouseIcon,
  BuildingIcon,
  StoreIcon,
  FlatIcon,
  DoorIcon,
  CarIcon,
  CheckIcon,
  ArrowRightIcon,
} from "@/components/home/Icons";
import { useCallback_ } from "@/components/home/CallbackModalProvider";

type System = {
  kind: "Аналоговая" | "IP цифровая";
  features: string[];
  oldPrice: string;
  price: string;
  highlight?: boolean;
};

type Tab = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  systems: [System, System];
};

const TABS: Tab[] = [
  {
    id: "home",
    label: "Дом",
    icon: HouseIcon,
    image: "/storage/.thumbs/preview477x423_02c3c1f0c90d268a25b99c95039c4dcb.jpeg",
    systems: [
      {
        kind: "Аналоговая",
        features: [
          "8 камер 800 ТВЛ",
          "Видеорегистратор 8 каналов",
          "Архив 30 суток",
          "Онлайн-доступ",
        ],
        oldPrice: "78 800 ₽",
        price: "от 70 900 ₽",
      },
      {
        kind: "IP цифровая",
        features: [
          "8 камер 1 Mpixel",
          "Изображение HD-качества",
          "Сервер на 8 камер",
          "Архив 20 суток",
          "Онлайн-доступ",
        ],
        oldPrice: "92 400 ₽",
        price: "от 84 000 ₽",
        highlight: true,
      },
    ],
  },
  {
    id: "office",
    label: "Офис",
    icon: BuildingIcon,
    image: "/storage/.thumbs/preview477x423_adccdb1296f482b6a3cf2a33039e91c8.jpeg",
    systems: [
      {
        kind: "Аналоговая",
        features: [
          "1 камера 800 ТВЛ",
          "Видеорегистратор 4 канала",
          "Архив 30 суток",
          "Онлайн-доступ",
        ],
        oldPrice: "15 000 ₽",
        price: "от 13 700 ₽",
      },
      {
        kind: "IP цифровая",
        features: [
          "1 камера 1 Mpixel",
          "Изображение HD-качества",
          "Сервер на 8 камер",
          "Архив 20 суток",
          "Онлайн-доступ",
        ],
        oldPrice: "19 000 ₽",
        price: "от 17 000 ₽",
        highlight: true,
      },
    ],
  },
  {
    id: "store",
    label: "Магазин",
    icon: StoreIcon,
    image: "/storage/.thumbs/preview477x423_9a86be7eb0a95846647940a54cc92b1a.jpeg",
    systems: [
      {
        kind: "Аналоговая",
        features: [
          "8 камер 800 ТВЛ",
          "Объектив на кассу с увеличением",
          "Регистратор 8 каналов",
          "Архив 60 суток",
        ],
        oldPrice: "53 900 ₽",
        price: "от 49 000 ₽",
      },
      {
        kind: "IP цифровая",
        features: [
          "8 камер 1 Mpixel, HD",
          "Объектив на кассу",
          "Регистратор 8 каналов",
          "Архив 60 суток",
        ],
        oldPrice: "67 600 ₽",
        price: "от 61 500 ₽",
        highlight: true,
      },
    ],
  },
  {
    id: "flat",
    label: "Квартира",
    icon: FlatIcon,
    image: "/storage/.thumbs/preview477x423_57067883dff75ef7b350dec6201c01e2.jpeg",
    systems: [
      {
        kind: "Аналоговая",
        features: [
          "4 камеры 800 ТВЛ",
          "Регистратор 4 канала",
          "1 микрофон",
          "Архив 30 суток",
        ],
        oldPrice: "38 400 ₽",
        price: "от 34 900 ₽",
      },
      {
        kind: "IP цифровая",
        features: [
          "4 камеры 600 ТВЛ + муляж датчиков движения",
          "Регистратор 4 канала",
          "Скрытый монтаж (доп.)",
          "Архив 30 суток",
        ],
        oldPrice: "45 800 ₽",
        price: "от 40 900 ₽",
        highlight: true,
      },
    ],
  },
  {
    id: "door",
    label: "Подъезд",
    icon: DoorIcon,
    image: "/storage/.thumbs/preview477x423_6a8208be5b8755b72fe41493e7690600.jpeg",
    systems: [
      {
        kind: "Аналоговая",
        features: [
          "1 камера 800 ТВЛ",
          "Регистратор 4 канала",
          "Домофония с выводом на монитор",
          "Архив 30 суток",
        ],
        oldPrice: "32 900 ₽",
        price: "от 28 900 ₽",
      },
      {
        kind: "IP цифровая",
        features: [
          "1 камера 1 Mpixel, HD",
          "Видеосервер 8 каналов",
          "IP-домофония",
          "Архив 30 суток",
        ],
        oldPrice: "47 300 ₽",
        price: "от 43 000 ₽",
        highlight: true,
      },
    ],
  },
  {
    id: "parking",
    label: "Парковка",
    icon: CarIcon,
    image: "/storage/.thumbs/preview477x423_2655ce0f0b986746a22e16f7cf5266c7.jpeg",
    systems: [
      {
        kind: "Аналоговая",
        features: [
          "8 уличных камер 800 ТВЛ",
          "Регистратор 8 каналов",
          "Шлагбаум и СКУД",
          "Архив 60 суток",
        ],
        oldPrice: "245 000 ₽",
        price: "от 230 000 ₽",
      },
      {
        kind: "IP цифровая",
        features: [
          "8 уличных камер 2 Mpixel, HD",
          "Видеосервер 8 каналов",
          "СКУД и шлагбаум",
          "Распознавание номеров (доп.)",
        ],
        oldPrice: "425 000 ₽",
        price: "от 410 000 ₽",
        highlight: true,
      },
    ],
  },
];

export function Solutions() {
  const [active, setActive] = useState<Tab>(TABS[0]);
  const { open } = useCallback_();

  return (
    <section className="section-pad relative">
      <div className="container-page">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
            Готовые решения
          </div>
          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Системы под любой{" "}
            <span className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-transparent">
              тип объекта
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-400">
            Выберите тип объекта — покажем комплекты аналоговой и цифровой
            системы с ценами.
          </p>
        </div>

        {/* табы */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActive(tab)}
                className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13.5px] font-semibold transition ${
                  isActive
                    ? "border-brand-400/40 bg-brand-400/10 text-brand-200 shadow-[0_10px_30px_-12px_rgba(34,211,238,0.5)]"
                    : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* контент таба */}
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_1fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-night-900">
            <Image
              src={active.image}
              alt={active.label}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-night-950/80 via-night-950/20 to-transparent" />
            <div className="relative aspect-[4/3] p-6 flex flex-col justify-end sm:p-8">
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
                Объект
              </div>
              <div className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                {active.label}
              </div>
            </div>
          </div>

          {active.systems.map((sys) => (
            <div
              key={sys.kind}
              className={`relative flex flex-col overflow-hidden rounded-3xl border p-7 transition ${
                sys.highlight
                  ? "border-brand-400/40 bg-gradient-to-b from-brand-400/10 via-white/[0.03] to-transparent shadow-[0_30px_80px_-30px_rgba(34,211,238,0.5)]"
                  : "border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent"
              }`}
            >
              {sys.highlight && (
                <span className="absolute right-5 top-5 rounded-full border border-brand-400/40 bg-brand-400/15 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-brand-200">
                  Рекомендуем
                </span>
              )}
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Комплект
              </div>
              <h3 className="mt-1 text-xl font-bold text-white">{sys.kind}</h3>
              <ul className="mt-5 flex-1 space-y-2.5 text-[13.5px] text-slate-300">
                {sys.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-400/15 text-brand-300">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <div className="text-xs text-slate-500 line-through">
                  {sys.oldPrice}
                </div>
                <div className="text-3xl font-black text-white">
                  {sys.price}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  open({
                    title: "Заявка на комплект",
                    source: `${sys.kind} для объекта «${active.label}»`,
                  })
                }
                className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-bold transition ${
                  sys.highlight
                    ? "bg-gradient-to-r from-brand-500 to-brand-300 text-night-950 hover:shadow-[0_18px_40px_-12px_rgba(34,211,238,0.7)]"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                Оставить заявку
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
