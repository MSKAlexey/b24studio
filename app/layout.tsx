import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Битрикс24 студия",
  description: "Внедрение и сопровождение Битрикс24 под ключ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}