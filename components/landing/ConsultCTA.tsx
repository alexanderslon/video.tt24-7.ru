import { LeadForm } from "@/components/ui/LeadForm";

export function ConsultCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-500" />
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.4), transparent 30%), radial-gradient(circle at 85% 80%, rgba(255,255,255,0.2), transparent 40%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center text-white">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight hero-title">
          Нужна консультация?
        </h2>
        <p className="mt-4 mx-auto max-w-xl text-white/85 text-lg">
          Оставьте заявку — перезвоним в течение 15 минут и ответим на все
          вопросы.
        </p>
        <div className="mt-10 max-w-2xl mx-auto">
          <LeadForm
            fields={["name", "phone"]}
            tone="dark"
            layout="inline"
            action="consult"
            systemInfo="Запрос консультации"
            submitLabel="Перезвоните мне"
            note="Нажимая кнопку, вы соглашаетесь с обработкой персональных данных."
          />
        </div>
      </div>
    </section>
  );
}
