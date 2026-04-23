"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { CloseIcon, CheckIcon } from "@/components/home/Icons";
import { PhoneMaskInput } from "@/components/home/PhoneMaskInput";

type OpenOpts = { title?: string; source: string };

type Ctx = {
  open: (opts: OpenOpts) => void;
};

const CallbackCtx = createContext<Ctx | null>(null);

export function useCallback_() {
  const ctx = useContext(CallbackCtx);
  if (!ctx) throw new Error("CallbackModalProvider is required");
  return ctx;
}

export function CallbackModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setOpen] = useState(false);
  const [title, setTitle] = useState("Заказать звонок");
  const [source, setSource] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const open = useCallback((opts: OpenOpts) => {
    setTitle(opts.title ?? "Заказать звонок");
    setSource(opts.source);
    setSent(false);
    setError(null);
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.set("system_info", source);
    fd.set("_action", "callback");

    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/zakaz", {
        method: "POST",
        body: fd,
        headers: { "X-Requested-With": "XMLHttpRequest" },
      });
      if (!res.ok) throw new Error(String(res.status));
      setSent(true);
      form.reset();
    } catch {
      setError("Не получилось отправить. Попробуйте ещё раз или позвоните нам.");
    } finally {
      setSending(false);
    }
  }

  return (
    <CallbackCtx.Provider value={{ open }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-night-950/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={close}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-b from-night-800 to-night-900 p-8 shadow-[0_40px_120px_-40px_rgba(6,182,212,0.4)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Закрыть"
              onClick={close}
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>

            {!sent ? (
              <>
                <div className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-400">
                  Заявка
                </div>
                <h3 className="mt-2 text-2xl font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  Оставьте номер — перезвоним в течение 15 минут в рабочее время.
                </p>
                <form className="mt-6 space-y-3" onSubmit={submit}>
                  <input type="hidden" name="_element" value="data" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Ваше имя"
                    className="w-full rounded-xl border border-white/10 bg-night-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-brand-400 focus:bg-night-950 focus:ring-2 focus:ring-brand-400/30"
                  />
                  <PhoneMaskInput required />
                  <button
                    type="submit"
                    disabled={sending}
                    className="relative flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-600 to-brand-400 px-5 py-3.5 text-sm font-semibold text-night-950 shadow-[0_10px_30px_-10px_rgba(34,211,238,0.6)] transition hover:shadow-[0_18px_40px_-12px_rgba(34,211,238,0.7)] disabled:opacity-60"
                  >
                    {sending ? "Отправляем…" : "Перезвоните мне"}
                  </button>
                  {error && (
                    <p className="text-center text-xs text-red-400">{error}</p>
                  )}
                  <p className="text-center text-[11px] leading-relaxed text-slate-500">
                    Нажимая кнопку, вы соглашаетесь на обработку персональных
                    данных
                  </p>
                </form>
              </>
            ) : (
              <div className="py-4 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-500/15 text-brand-300 ring-8 ring-brand-500/10">
                  <CheckIcon className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-white">
                  Заявка принята
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Наш специалист свяжется с вами в ближайшее время для
                  уточнения деталей.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-white/90 transition hover:bg-white/5"
                >
                  Закрыть
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </CallbackCtx.Provider>
  );
}
