"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { clsx } from "@/lib/clsx";

type Field = "name" | "phone" | "email";

export function LeadForm({
  fields = ["name", "phone"],
  systemInfo,
  action = "form",
  submitLabel = "Отправить",
  tone = "light",
  layout = "inline",
  note,
  onSuccess,
}: {
  fields?: Field[];
  systemInfo?: string;
  action?: string;
  submitLabel?: string;
  tone?: "light" | "dark";
  layout?: "inline" | "stacked";
  note?: ReactNode;
  onSuccess?: () => void;
}) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    if (systemInfo && !data.get("system_info")) {
      data.set("system_info", systemInfo);
    }
    data.set("_action", action);

    try {
      const res = await fetch("/api/zakaz", {
        method: "POST",
        body: data,
        headers: { "x-requested-with": "XMLHttpRequest" },
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      form.reset();
      onSuccess?.();
      router.push("/success");
    } catch (err) {
      console.error(err);
      setError(
        "Не удалось отправить. Позвоните нам напрямую: +7 (3843) 209-707"
      );
      setState("error");
    }
  }

  const dark = tone === "dark";
  const input = clsx(
    "h-12 rounded-xl px-4 text-[15px] outline-none transition w-full",
    "placeholder:text-muted-2/80",
    dark
      ? "bg-white/10 text-white border border-white/15 focus:border-brand-300 focus:bg-white/15"
      : "bg-white text-ink border border-line focus:border-brand-500 focus:shadow-[0_0_0_3px_rgba(8,145,178,0.18)]"
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={clsx(
        "w-full",
        layout === "inline"
          ? "grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(180px,1fr))] sm:auto-rows-[auto] items-end"
          : "flex flex-col gap-3"
      )}
    >
      {fields.includes("name") && (
        <input
          type="text"
          name="name"
          placeholder="Ваше имя"
          required
          className={input}
          aria-label="Имя"
        />
      )}
      {fields.includes("phone") && (
        <input
          type="tel"
          name="phone"
          placeholder="+7 (___) ___-__-__"
          required
          className={input}
          aria-label="Телефон"
        />
      )}
      {fields.includes("email") && (
        <input
          type="email"
          name="email"
          placeholder="Ваш e-mail"
          className={input}
          aria-label="E-mail"
        />
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className={clsx(
          "h-12 rounded-full px-6 font-semibold text-sm tracking-wide transition-all",
          "disabled:opacity-70 disabled:cursor-not-allowed",
          "bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 text-white",
          "shadow-[0_10px_28px_-10px_rgba(8,145,178,0.6)]",
          "hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(8,145,178,0.65)] active:translate-y-0"
        )}
      >
        {state === "sending" ? "Отправляем…" : submitLabel}
      </button>

      {note && (
        <p
          className={clsx(
            "text-xs sm:col-span-full",
            dark ? "text-white/60" : "text-muted-2"
          )}
        >
          {note}
        </p>
      )}
      {error && (
        <p className="text-sm text-red-500 sm:col-span-full">{error}</p>
      )}
    </form>
  );
}
