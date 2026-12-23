import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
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
  weight: ["400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://avisheksarkar.com"),
  title: "Avishek Sarkar — Bangladesh Navy EN-1 & Full-Stack Developer",
  icons: { icon: "/icon.svg" },
  description:
    "Portfolio of Avishek Sarkar (Avi) — Bangladesh Navy EN-1 (Batch 2019/B), Marine Electrical Technology scholar at NIT, and full-stack web developer.",
  openGraph: {
    type: "website",
    title: "Avishek Sarkar (Avi)",
    description:
      "Discipline builds character, knowledge builds capability, and innovation builds the future.",
    images: ["/images/avishek-portrait.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avishek Sarkar (Avi)",
    description:
      "Marine electrical technology & full-stack web engineering.",
    images: ["/images/avishek-portrait.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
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
      className={`${bricolage.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
