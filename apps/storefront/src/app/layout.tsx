import type { Metadata } from "next";
import { aktivGrotesk, montserrat } from "@/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Art Garage Merch",
  description: "Мерч и сувенирная продукция с нанесением",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${aktivGrotesk.variable} ${montserrat.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
