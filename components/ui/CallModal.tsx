"use client";

import { useEffect } from "react";
import { LeadForm } from "./LeadForm";

export function CallModal({
  open,
  onClose,
  title = "Закажите обратный звонок",
  subtitle = "Перезвоним в течение 15 минут и ответим на все вопросы.",
  systemInfo = "Заявка на обратный звонок",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  systemInfo?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center px-4 py-8"
      aria-modal
      role="dialog"
    >
      <button
        type="button"
        aria-label="Закрыть"
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-[0_30px_80px_-20px_rgba(8,47,73,0.45)] p-7 sm:p-9 animate-[fadeUp_0.35s_ease-out_both]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute top-4 right-4 h-9 w-9 rounded-full grid place-items-center text-muted-2 hover:text-ink hover:bg-surface-2 transition"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            aria-hidden
          >
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <h3 className="text-xl sm:text-2xl font-bold text-ink tracking-tight">
          {title}
        </h3>
        <p className="mt-2 text-sm text-muted">{subtitle}</p>
        <div className="mt-6">
          <LeadForm
            fields={["name", "phone"]}
            systemInfo={systemInfo}
            action="callback"
            layout="stacked"
            submitLabel="Перезвоните мне"
            note="Мы не передаём данные третьим лицам."
          />
        </div>
      </div>
    </div>
  );
}
