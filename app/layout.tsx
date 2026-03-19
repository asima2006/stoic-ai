import type { Metadata } from "next";
import { Cinzel, IM_Fell_English } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel-next",
  display: "swap",
});

const imFellEnglish = IM_Fell_English({
  subsets: ["latin"],
  variable: "--font-fell-next",
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stoic.ai — Counsel of Marcus Aurelius",
  description:
    "Seek wisdom from Marcus Aurelius, Emperor of Rome and Stoic philosopher. Ask your questions, receive counsel drawn from the Meditations.",
  openGraph: {
    title: "Stoic.ai",
    description: "An audience with Marcus Aurelius, Emperor of Rome.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${imFellEnglish.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}