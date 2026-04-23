import Image from "next/image";
import { CallButton } from "@/components/ui/CallButton";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden min-h-[100svh] flex flex-col">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/.thumbs/preview1920x925_bg1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <video
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          poster="/images/.thumbs/preview1920x925_bg1.jpg"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/images/img/header.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(165deg,rgba(11,18,32,0.88)_0%,rgba(11,18,32,0.5)_40%,rgba(11,18,32,0.92)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(34,211,238,0.22),transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="flex-1 flex items-center pt-24 pb-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/85 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand-300 opacity-70 animate-[pulseDot_1.8s_ease-in-out_infinite]" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-300" />
              </span>
              Новокузнецк и область · с 2012 года
            </div>

            <h1 className="hero-title mt-6 text-white font-bold leading-[1.05] tracking-tight text-[clamp(34px,5.2vw,66px)]">
              Продажа и установка <br className="hidden sm:block" />
              систем{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-200 via-brand-300 to-brand-400">
                видеонаблюдения
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg sm:text-xl text-white/80 leading-relaxed">
              Для дома, офиса, магазина. IP-видеонаблюдение по цене аналогового,
              монтаж под ключ и гарантия 12 месяцев.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <CallButton
                variant="primary"
                size="lg"
                systemInfo="Заявка на консультацию специалиста"
                modalTitle="Оставьте заявку"
                modalSubtitle="Наш специалист свяжется с вами в течение 15 минут."
              >
                Оставить заявку
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </CallButton>
              <CallButton
                variant="ghost"
                size="lg"
                systemInfo="Заявка на обратный звонок"
                modalTitle="Заказать обратный звонок"
              >
                Заказать звонок
              </CallButton>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
              {[
                { k: "12 лет", v: "на рынке" },
                { k: "24 часа", v: "на монтаж до 10 камер" },
                { k: "1 год", v: "официальной гарантии" },
                { k: "24/7", v: "режим работы" },
              ].map((i) => (
                <div key={i.k}>
                  <div className="text-white text-lg sm:text-xl font-semibold tracking-tight">
                    {i.k}
                  </div>
                  <div className="text-white/55 text-[13px] leading-snug mt-1">
                    {i.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 hover:text-white/80 transition flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.2em]"
        aria-label="Скролл вниз"
      >
        <span>Листайте</span>
        <svg viewBox="0 0 24 24" className="h-4 w-4 animate-bounce" fill="none" aria-hidden>
          <path
            d="M7 10l5 5 5-5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
