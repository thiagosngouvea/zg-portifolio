import type { Metadata } from "next";
import { Syne, Instrument_Serif, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Zózimo Guilherme — Designer Gráfico & Direção Criativa",
  description:
    "Portfólio interativo de Zózimo Guilherme — Designer Gráfico Pleno especializado em campanhas publicitárias, identidades visuais, web design e IA aplicada ao design.",
  referrer: "no-referrer",
  openGraph: {
    title: "Zózimo Guilherme — Designer Gráfico & Direção Criativa",
    description:
      "Portfólio interativo com 12 projetos reais do Behance, processo criativo com IA e currículo completo.",
    type: "website",
    locale: "pt_BR",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%2309090B'/%3E%3Ctext x='50%25' y='56%25' text-anchor='middle' font-family='Georgia,serif' font-weight='700' font-size='28' fill='%23F4F2EE'%3EZG%3C/text%3E%3Ccircle cx='51' cy='46' r='4' fill='%23F2385A'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-theme="dark"
      suppressHydrationWarning
      className={`${syne.variable} ${instrumentSerif.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
