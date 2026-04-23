import { SITE } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contacts() {
  return (
    <section id="contacts" className="relative bg-ink text-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 0% 0%, rgba(8,145,178,0.35), transparent 55%), radial-gradient(ellipse 60% 50% at 100% 100%, rgba(34,211,238,0.2), transparent 60%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 grid lg:grid-cols-[1fr_1.2fr] gap-10 items-start">
        <div>
          <SectionHeading
            align="left"
            tone="dark"
            eyebrow="Контакты"
            title="Приезжайте или звоните"
            subtitle="Мы всегда рады показать оборудование в офисе или выехать на ваш объект для замеров."
          />

          <div className="mt-10 space-y-6">
            <ContactRow
              icon={
                <path
                  d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              }
              label="Телефон"
              primary={
                <a
                  href={SITE.phoneHref}
                  className="text-white hover:text-brand-200 transition"
                >
                  {SITE.phone}
                </a>
              }
              secondary={
                <a href={SITE.phone2Href} className="text-white/60 hover:text-white/90 transition">
                  {SITE.phone2}
                </a>
              }
            />
            <ContactRow
              icon={
                <>
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M4 7l8 6 8-6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </>
              }
              label="E-mail"
              primary={
                <a
                  href={SITE.emailHref}
                  className="text-white hover:text-brand-200 transition"
                >
                  {SITE.email}
                </a>
              }
            />
            <ContactRow
              icon={
                <>
                  <path
                    d="M12 21s-7-6.3-7-12a7 7 0 1 1 14 0c0 5.7-7 12-7 12z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="9"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </>
              }
              label="Адрес"
              primary={<span>{SITE.address}</span>}
              secondary={<span className="text-white/60">{SITE.worktime}</span>}
            />
          </div>
        </div>

        <div className="relative rounded-3xl overflow-hidden border border-white/10 min-h-[380px] lg:min-h-[500px] bg-white/5">
          <iframe
            src="https://yandex.ru/map-widget/v1/?um=constructor%3Afc544fca0df6aeb1fbfcd7638b398682be7dd40b5d37b70a22f37db094889dc4&source=constructor"
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            title="Карта"
          />
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  primary,
  secondary,
}: {
  icon: React.ReactNode;
  label: string;
  primary: React.ReactNode;
  secondary?: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="shrink-0 h-11 w-11 rounded-2xl bg-white/8 border border-white/10 grid place-items-center text-brand-200">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          {icon}
        </svg>
      </div>
      <div>
        <div className="text-xs uppercase tracking-[0.15em] text-white/50">
          {label}
        </div>
        <div className="mt-1 text-lg sm:text-xl font-semibold">{primary}</div>
        {secondary && (
          <div className="mt-0.5 text-sm">{secondary}</div>
        )}
      </div>
    </div>
  );
}
