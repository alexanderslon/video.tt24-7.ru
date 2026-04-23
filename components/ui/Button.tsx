import Link from "next/link";
import { clsx } from "@/lib/clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "ghost" | "outline" | "soft";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-all duration-200 ease-out select-none whitespace-nowrap rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:ring-brand-400 disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-br from-brand-700 via-brand-600 to-brand-400 shadow-[0_10px_30px_-10px_rgba(8,145,178,0.6)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(8,145,178,0.65)] active:translate-y-0",
  ghost:
    "text-white bg-white/10 backdrop-blur-md border border-white/25 hover:bg-white/20 hover:border-white/60",
  outline:
    "text-ink border border-line bg-white hover:border-brand-500 hover:text-brand-700",
  soft:
    "text-brand-800 bg-brand-50 hover:bg-brand-100 border border-brand-100",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-7 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type LinkProps = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

export function Button(props: ButtonProps | LinkProps) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  const cls = clsx(base, variants[variant], sizes[size], props.className);

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a
          href={props.href}
          className={cls}
          onClick={props.onClick}
          rel="noopener noreferrer"
        >
          {props.children}
        </a>
      );
    }
    return (
      <Link href={props.href} className={cls} onClick={props.onClick}>
        {props.children}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children,
    ...buttonAttrs
  } = props;
  void _v;
  void _s;
  void _c;
  return (
    <button className={cls} {...buttonAttrs}>
      {children}
    </button>
  );
}
