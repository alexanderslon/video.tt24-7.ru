"use client";

import { forwardRef, useCallback, type InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "name"> & {
  name?: string;
};

/** Лёгкая маска +7 (___) ___-__-__ без внешних зависимостей. */
export const PhoneMaskInput = forwardRef<HTMLInputElement, Props>(
  function PhoneMaskInput({ name = "phone", className, ...rest }, ref) {
    const handleInput = useCallback(
      (e: React.FormEvent<HTMLInputElement>) => {
        const input = e.currentTarget;
        const digits = input.value.replace(/\D/g, "").slice(0, 11);
        const normalized = digits.startsWith("8")
          ? "7" + digits.slice(1)
          : digits.startsWith("7")
            ? digits
            : digits.length > 0
              ? "7" + digits
              : "";

        const parts = normalized.slice(1);
        let out = "+7";
        if (parts.length > 0) out += ` (${parts.slice(0, 3)}`;
        if (parts.length >= 3) out += `)`;
        if (parts.length > 3) out += ` ${parts.slice(3, 6)}`;
        if (parts.length > 6) out += `-${parts.slice(6, 8)}`;
        if (parts.length > 8) out += `-${parts.slice(8, 10)}`;
        input.value = out;
      },
      []
    );

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      if (!e.currentTarget.value) e.currentTarget.value = "+7 (";
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      if (e.currentTarget.value === "+7 (") e.currentTarget.value = "";
    };

    return (
      <input
        ref={ref}
        type="tel"
        name={name}
        inputMode="tel"
        autoComplete="tel"
        placeholder="+7 (___) ___-__-__"
        onInput={handleInput}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={
          className ??
          "w-full rounded-xl border border-white/10 bg-night-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-brand-400 focus:bg-night-950 focus:ring-2 focus:ring-brand-400/30"
        }
        {...rest}
      />
    );
  }
);
