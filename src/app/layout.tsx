import type { Metadata } from "next";
import { Inter, Great_Vibes, Playfair_Display, Amiri } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const greatVibes = Great_Vibes({ 
  weight: "400", 
  subsets: ["latin"], 
  variable: "--font-script" 
});
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-serif" 
});
const amiri = Amiri({ 
  weight: ["400", "700"], 
  subsets: ["arabic"], 
  variable: "--font-arabic" 
});

export const metadata: Metadata = {
  title: "Happy Birthday, Salsabil ❤️",
  description: "A love letter and celebration for Salsabil Grissi – Happy 24th Birthday & Congratulations on your graduation as a Nurse!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${greatVibes.variable} ${playfair.variable} ${amiri.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
