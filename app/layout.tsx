// Файл: app/layout.tsx (Правильная версия с импортом стилей)

import type { Metadata } from "next";
import { Inter } from "next/font/google";

// ВОТ САМАЯ ВАЖНАЯ СТРОКА! ОНА ПОДКЛЮЧАЕТ ВСЕ СТИЛИ.
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Valosel App",
  description: "Sähkömittauspöytäkirjat",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fi">
      <body className={inter.className}>{children}</body>
    </html>
  );
}