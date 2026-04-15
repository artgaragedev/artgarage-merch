import type { Metadata } from "next";
import { aktivGrotesk, montserrat } from "@/fonts";
import { cn } from "@/lib/utils";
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
    <html
      lang="ru"
      className={cn(aktivGrotesk.variable, montserrat.variable)}
    >
      <body className="font-body antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
