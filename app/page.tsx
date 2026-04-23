import type { Metadata } from "next";
import { CallbackModalProvider } from "@/components/home/CallbackModalProvider";
import { Nav } from "@/components/home/Nav";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Advantages } from "@/components/home/Advantages";
import { Catalog } from "@/components/home/Catalog";
import { CatalogLeadForm } from "@/components/home/CatalogLeadForm";
import { Solutions } from "@/components/home/Solutions";
import { Calculator } from "@/components/home/Calculator";
import { WhyUs } from "@/components/home/WhyUs";
import { Shots } from "@/components/home/Shots";
import { Contacts } from "@/components/home/Contacts";
import { Footer } from "@/components/home/Footer";
import { ScrollTop } from "@/components/home/ScrollTop";

export const metadata: Metadata = {
  title: "VIDEO24-7 — системы видеонаблюдения в Новокузнецке",
  description:
    "Продажа и установка систем видеонаблюдения: IP и аналоговые камеры, монтаж под ключ, гарантия 1 год. Новокузнецк и Кемеровская область.",
};

export default function Home() {
  return (
    <CallbackModalProvider>
      <Nav active="/" />
      <main className="pt-0">
        <Hero />
        <Stats />
        <Advantages />
        <Catalog />
        <CatalogLeadForm />
        <Solutions />
        <Calculator />
        <WhyUs />
        <Shots />
        <Contacts />
      </main>
      <Footer />
      <ScrollTop />
    </CallbackModalProvider>
  );
}
