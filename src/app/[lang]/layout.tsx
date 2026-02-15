import type { Metadata } from "next";
import { Playfair_Display, Inter, Italianno } from "next/font/google";
import "../globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const italianno = Italianno({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumina | Soulful Handcrafted Candles",
  description: "Discover our premium collection of handcrafted soy candles.",
};

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ru" }];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = lang as "en" | "ru";
  return (
    <html lang={locale} className={`${playfair.variable} ${inter.variable} ${italianno.variable}`}>
      <body>{children}</body>
    </html>
  );
}
