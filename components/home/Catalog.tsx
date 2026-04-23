"use client";

import Image from "next/image";
import { useCallback_ } from "@/components/home/CallbackModalProvider";
import { ArrowRightIcon } from "@/components/home/Icons";

type Item = {
  title: string;
  oldPrice: string;
  price: string;
  image: string;
};

const items: Item[] = [
  {
    title: "Внутренняя камера 2 Mp",
    oldPrice: "от 2 450 ₽",
    price: "от 1 950 ₽",
    image: "/storage/885ea3b8430f9e9f05e4f05b1aea5295.png",
  },
  {
    title: "Уличная камера",
    oldPrice: "от 3 800 ₽",
    price: "от 2 850 ₽",
    image: "/storage/0e77b9528777cc5a6a82a2bbe3bd41cd.jpeg",
  },
  {
    title: "Беспроводная IP-система",
    oldPrice: "от 23 600 ₽",
    price: "от 18 000 ₽",
    image: "/storage/d272fa8d522b4d4bcddba31db68d969b.jpeg",
  },
  {
    title: "Миниатюрная камера",
    oldPrice: "от 3 240 ₽",
    price: "от 2 850 ₽",
    image: "/storage/9a50dd8f57c899cf6e57e426ba571e8e.jpeg",
  },
  {
    title: "Камера + датчик движения",
    oldPrice: "от 4 650 ₽",
    price: "от 3 990 ₽",
    image: "/images/img/.thumbs/preview240x240_cat-4.jpeg",
  },
  {
    title: "Видеорегистратор",
    oldPrice: "от 4 800 ₽",
    price: "от 3 950 ₽",
    image: "/storage/413f8878c4dcc4f4f6f26cbca23ab1cb.png",
  },
  {
    title: "Источник бесп. питания",
    oldPrice: "от 1 760 ₽",
    price: "от 1 400 ₽",
    image: "/storage/6d3d27c03235b11126e5b497a8685432.jpeg",
  },
  {
    title: "Цветной домофон",
    oldPrice: "от 5 400 ₽",
    price: "от 4 750 ₽",
    image: "/storage/927e383b4c9b9f4bdfc4053705d0f84a.jpeg",
  },
];

export function Catalog() {
  const { open } = useCallback_();
  return (
    <section className="section-pad relative">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
              Каталог
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Оборудование{" "}
              <span className="bg-gradient-to-r from-brand-300 to-brand-400 bg-clip-text text-transparent">
                со скидкой
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Камеры, регистраторы, домофоны и питание — под любую задачу.
              Полный каталог пришлём на e-mail.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              open({
                title: "Получить каталог",
                source: "Каталог — запросить полный каталог",
              })
            }
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-brand-400/40 hover:bg-white/10"
          >
            Получить каталог
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <li
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-5 transition hover:-translate-y-1 hover:border-brand-400/40 hover:shadow-[0_24px_60px_-24px_rgba(34,211,238,0.4)]"
            >
              <div className="absolute right-4 top-4 rounded-full bg-brand-400/15 px-2 py-0.5 text-[10.5px] font-semibold tracking-wider text-brand-200">
                −20%
              </div>
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-white/5 p-3">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={240}
                  height={240}
                  className="h-full w-full object-contain transition group-hover:scale-105"
                  unoptimized
                />
              </div>
              <div className="mt-4 text-[15px] font-semibold leading-snug text-white">
                {item.title}
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-[13px] text-slate-500 line-through">
                  {item.oldPrice}
                </span>
                <span className="text-[17px] font-bold text-brand-300">
                  {item.price}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-sm text-slate-500">
          …и ещё более <span className="text-brand-300 font-semibold">100</span>{" "}
          товаров в полном каталоге
        </p>
      </div>
    </section>
  );
}
