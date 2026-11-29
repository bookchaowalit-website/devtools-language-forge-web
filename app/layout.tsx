import type { Metadata } from "next";
import { Geist, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { socialCard } from "../lib/social-card";

// Font variables sit on <html>: the App shell tokens live on :root and read them from there.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Thai phrases get one loaded face instead of whatever the device falls back to.
const notoThai = Noto_Sans_Thai({ variable: "--font-thai", subsets: ["thai"], weight: ["400", "600"] });

const description = "A small Thai phrase practice desk: read a phrase, pick its meaning, check your answer.";

const SOCIAL_CARD = socialCard("https://language.bookchaowalit.com");

export const metadata: Metadata = {
  title: "Language Forge | Bookchaowalit",
  description,
  authors: [{ name: "Bookchaowalit", url: "https://bookchaowalit.com" }],
  metadataBase: new URL("https://language.bookchaowalit.com"),
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "https://language.bookchaowalit.com", title: "Language Forge | Bookchaowalit", description, siteName: "Bookchaowalit", ...SOCIAL_CARD.openGraph },
  twitter: SOCIAL_CARD.twitter,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${notoThai.variable}`}>
      <body>{children}</body>
    </html>
  );
}
