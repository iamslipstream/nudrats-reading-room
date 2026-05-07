import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, Inter, Italianno } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
});
const italianno = Italianno({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-italianno",
});

export const metadata: Metadata = {
  title: "Nudrat's Reading Room",
  description:
    "A small, candlelit guide to the most romantic bookshops in Europe — fireplaces, ladders, resident cats, and shelves that smell of old paper.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${playfair.variable} ${inter.variable} ${italianno.variable}`}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
