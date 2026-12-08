import type { Metadata } from "next";
import { Tiro_Devanagari_Marathi, Noto_Serif_Devanagari, Tillana, Pinyon_Script } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { invite } from "@/lib/invite";
import "./globals.css";

// Marathi serif for headings/caps text (replaces Cinzel).
const caps = Tiro_Devanagari_Marathi({ subsets: ["devanagari"], weight: "400", variable: "--font-caps" });
// Marathi serif for reading text — welcome paragraph, address, captions (replaces Cormorant Garamond).
const body = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["400", "500", "600"], variable: "--font-body" });
// Calligraphic Marathi script — flourish lines and the bride/groom names (replaces Great Vibes).
const script = Tillana({ subsets: ["devanagari"], weight: ["400", "600", "700", "800"], variable: "--font-script" });
// Monogram initials stay Latin ("DR").
const monogram = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-monogram" });

export const metadata: Metadata = {
  title: `${invite.groom} & ${invite.bride} · शुभविवाह निमंत्रण`,
  description: `${invite.date.day} ${invite.date.month} ${invite.date.year} — आपली उपस्थिती प्रार्थनीय`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mr" className={`${caps.variable} ${body.variable} ${script.variable} ${monogram.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
