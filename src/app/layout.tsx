import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://avisheksarkar.com"),
  title: "Avishek Sarkar (Avi) — Bangladesh Navy EN-1 & Full-Stack Developer",
  icons: {
    icon: "/icon.svg",
  },
  description:
    "Interactive portfolio of Avishek Sarkar (Avi) — Bangladesh Navy EN-1 (Batch 2019/B), Marine Electrical Technology scholar at NIT, and Full-Stack Web Developer building Next.js, PWAs, AI SEO tools, and Kotlin games.",
  keywords: [
    "Avishek Sarkar",
    "Bangladesh Navy",
    "EN-1",
    "Marine Electrical Technology",
    "Naval Institute of Technology",
    "Full-Stack Web Developer",
    "DevsAround",
    "Next.js",
    "File-trans",
    "SEO Pulse AI",
    "ExamLense"
  ],
  authors: [{ name: "Avishek Sarkar" }],
  openGraph: {
    type: "website",
    title: "Avishek Sarkar (Avi) — Military × Electrical × Software",
    description:
      "Discipline builds character, knowledge builds capability, and innovation builds the future.",
    images: ["/images/pillar-navy.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avishek Sarkar — Bangladesh Navy EN-1 & Full-Stack Developer",
    description:
      "Combining Military Discipline, Marine Electrical Technology, and Digital Innovation.",
    images: ["/images/pillar-navy.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#060c14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="abyssal"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
