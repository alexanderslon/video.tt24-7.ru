import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans-app",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VIDEO24-7 — системы видеонаблюдения в Новокузнецке",
    template: "%s · VIDEO24-7",
  },
  description:
    "Продажа и установка систем видеонаблюдения в Новокузнецке и Кемеровской области. IP и аналоговые системы, монтаж под ключ, гарантия 1 год.",
  icons: { icon: "/images/img/favicon.png" },
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={manrope.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
