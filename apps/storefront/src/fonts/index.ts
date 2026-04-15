import localFont from "next/font/local";
import { Montserrat } from "next/font/google";

/**
 * Aktiv Grotesk — display font (headings, UI accents).
 * Using variable-weight-width woff2: single file covers full weight & width axes.
 */
export const aktivGrotesk = localFont({
  variable: "--font-display",
  display: "swap",
  src: [
    {
      path: "./aktiv-grotesk/AktivGrotesk-Variable.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "./aktiv-grotesk/AktivGrotesk-Variable-Italic.woff2",
      style: "italic",
      weight: "100 900",
    },
  ],
});

/**
 * Montserrat — body font (paragraphs, product copy, forms).
 */
export const montserrat = Montserrat({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});
