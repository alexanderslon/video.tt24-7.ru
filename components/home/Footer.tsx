import Link from "next/link";
import { PhoneIcon, MailIcon, PinIcon } from "@/components/home/Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 bg-night-950">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 shadow-[0_8px_24px_-8px_rgba(34,211,238,0.6)]">
                <span className="absolute inset-[3px] rounded-[9px] bg-night-950" />
                <span className="relative block h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_0_3px_rgba(34,211,238,0.25)]" />
              </span>
              <span className="text-[17px] font-bold tracking-tight text-white">
                VIDEO<span className="text-brand-400">24</span>-7
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-slate-400">
              Технологии безопасности. Продажа, проектирование и монтаж систем
              видеонаблюдения в Новокузнецке и Кемеровской области с 2018 года.
            </p>
          </div>

          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-slate-500">
              Разделы
            </div>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/"
                  className="text-slate-300 transition hover:text-brand-300"
                >
                  Видеонаблюдение
                </Link>
              </li>
              <li>
                <Link
                  href="/installation"
                  className="text-slate-300 transition hover:text-brand-300"
                >
                  Монтаж ОПС
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-slate-300 transition hover:text-brand-300"
                >
                  Обслуживание ОПС
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wider text-slate-500">
              Контакты
            </div>
            <ul className="mt-4 space-y-3 text-[13.5px] text-slate-300">
              <li className="flex items-start gap-3">
                <PhoneIcon className="mt-0.5 h-4 w-4 text-brand-400" />
                <a
                  href="tel:+73843209707"
                  className="hover:text-brand-300 transition"
                >
                  +7 (3843) 209-707
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MailIcon className="mt-0.5 h-4 w-4 text-brand-400" />
                <a
                  href="mailto:video24-7@inbox.ru"
                  className="hover:text-brand-300 transition"
                >
                  video24-7@inbox.ru
                </a>
              </li>
              <li className="flex items-start gap-3">
                <PinIcon className="mt-0.5 h-4 w-4 text-brand-400" />
                <span>г. Новокузнецк, ул. Орджоникидзе, 18, офис 440</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-[12.5px] text-slate-500 sm:flex-row sm:items-center">
          <div>© {year} VIDEO24-7 · Технологии безопасности</div>
          <div>Работаем без выходных, с 10:00 до 19:00</div>
        </div>
      </div>
    </footer>
  );
}
